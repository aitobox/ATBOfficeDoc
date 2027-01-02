#!/usr/bin/env bash

# test.sh - Local build, lint, and preview script for ATBOffice Documentation
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

BOLD='\033[1m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
RED='\033[0;31m'
NC='\033[0m'

if [ -n "$NO_COLOR" ] || [ ! -t 1 ]; then
    BOLD=''
    GREEN=''
    BLUE=''
    YELLOW=''
    CYAN=''
    RED=''
    NC=''
fi

PORT=8000
BUILD_ONLY=false
AUTO_OPEN=true
SERVE_MODE=""

print_usage() {
    cat << EOF
${BOLD}Usage:${NC} ./test.sh [OPTIONS]

${BOLD}Options:${NC}
  -b, --build-only        Only compile static files to site/, do not start preview server
  -p, --port <PORT>       Specify preview server port (default: 8000)
      --no-open           Do not automatically open default web browser
  -s, --serve             Run zensical live dev server (hot reload)
  -l, --lint              Check Markdown lists blank spacing across docs/
      --fix-lists         Auto-format Markdown lists blank spacing in place
  -h, --help              Show this help message and exit

${BOLD}Examples:${NC}
  ./test.sh               # Compile 11-language docs and start local preview server
  ./test.sh -b            # Only compile static files to site/
  ./test.sh -l            # Check Markdown list blank spacing
  ./test.sh --fix-lists   # Auto-fix Markdown list blank spacing
  ./test.sh -s            # Live edit mode with Zensical hot reload
  ./test.sh -p 8080       # Preview on port 8080
EOF
}

while [[ $# -gt 0 ]]; do
    case "$1" in
        -b|--build-only)
            BUILD_ONLY=true
            shift
            ;;
        -l|--lint)
            if [ -f "scripts/format_markdown_lists.py" ]; then
                python3 scripts/format_markdown_lists.py --check
            else
                echo -e "${YELLOW}Warning:${NC} scripts/format_markdown_lists.py not found."
            fi
            exit $?
            ;;
        --fix-lists)
            if [ -f "scripts/format_markdown_lists.py" ]; then
                python3 scripts/format_markdown_lists.py --fix
            else
                echo -e "${YELLOW}Warning:${NC} scripts/format_markdown_lists.py not found."
            fi
            exit $?
            ;;
        -s|--serve)
            SERVE_MODE="true"
            shift
            ;;
        -p|--port)
            if [ -n "$2" ] && [[ "$2" =~ ^[0-9]+$ ]]; then
                PORT="$2"
                shift 2
            else
                echo -e "${RED}Error:${NC} --port requires a numeric argument."
                exit 1
            fi
            ;;
        --no-open)
            AUTO_OPEN=false
            shift
            ;;
        -h|--help)
            print_usage
            exit 0
            ;;
        *)
            echo -e "${RED}Unknown option:${NC} $1"
            print_usage
            exit 1
            ;;
    esac
done

# Check if zensical is installed
if ! command -v zensical &> /dev/null; then
    echo -e "${RED}Error:${NC} 'zensical' command not found."
    echo -e "Please activate your environment or install dependencies:"
    echo -e "  pip install -r requirements.txt"
    exit 1
fi

# Live dev server mode
if [ "$SERVE_MODE" = "true" ]; then
    echo -e "${BLUE}==>${NC} ${BOLD}Starting Zensical live development server...${NC}"
    CONFIG_FLAG=""
    if [ -f "zensical.en.toml" ]; then
        CONFIG_FLAG="-f zensical.en.toml"
    elif [ -f "zensical.toml" ]; then
        CONFIG_FLAG="-f zensical.toml"
    fi
    zensical serve $CONFIG_FLAG
    exit 0
fi

# Clean site directory so stale legacy paths never linger
rm -rf site
mkdir -p site

# 0. Verify generated i18n configs & root redirect HTMLs match data/locales.json
if [ -f "scripts/sync_i18n_configs.py" ]; then
    echo -e "${BLUE}==>${NC} ${BOLD}Checking i18n config synchronization...${NC}"
    python3 scripts/sync_i18n_configs.py --check
fi

# 1. Build Astro 11-language landing page (if landing/ subproject exists)
if [ -d "landing" ]; then
    if ! command -v npm &> /dev/null; then
        echo -e "${RED}Error:${NC} 'npm' command not found. Node.js 22+ is required to build landing/."
        exit 1
    fi

    if [ ! -d "landing/node_modules" ]; then
        echo -e "${BLUE}==>${NC} ${BOLD}Installing landing page dependencies...${NC}"
        npm --prefix landing ci || npm --prefix landing install
    fi

    echo -e "${BLUE}==>${NC} ${BOLD}Validating & building Astro landing page...${NC}"
    npm --prefix landing run test:data
    npm --prefix landing run build

    cp -R landing/dist/. site/
fi

# 2. Copy shared static assets once -> site/guide/assets/
if [ -d "docs/_shared" ]; then
    echo -e "${BLUE}==>${NC} ${BOLD}Copying shared handbook assets to site/guide/assets/...${NC}"
    mkdir -p site/guide/assets
    cp -R docs/_shared/. site/guide/assets/
fi

# 3. Multi-config Zensical documentation build -> site/guide/<lang>/
CONFIG_FILES=()
for f in zensical.*.toml; do
    if [ -f "$f" ]; then
        CONFIG_FILES+=("$f")
    fi
done

if [ ${#CONFIG_FILES[@]} -eq 0 ]; then
    echo -e "${RED}Error:${NC} No zensical.*.toml found in current directory."
    exit 1
fi

echo -e "${BLUE}==>${NC} ${BOLD}Building ATBOffice documentation with Zensical...${NC}"
for cfg in "${CONFIG_FILES[@]}"; do
    echo -e "  ${CYAN}->${NC} Compiling with config: ${BOLD}$cfg${NC}"
    zensical build -f "$cfg"
done

# 3. Copy root_index.html, guide_index.html, CNAME, and create .nojekyll for GitHub Pages compatibility
if [ -f "root_index.html" ] && [ -d "site" ]; then
    cp root_index.html site/index.html
fi

if [ -f "guide_index.html" ] && [ -d "site" ]; then
    mkdir -p site/guide
    cp guide_index.html site/guide/index.html
fi

# Copy CNAME and create .nojekyll for GitHub Pages compatibility
if [ -d "site" ]; then
    if [ -f "CNAME" ]; then
        cp CNAME site/CNAME
    fi
    touch site/.nojekyll
fi

echo -e "${GREEN}==>${NC} ${BOLD}Build completed successfully!${NC}"

if [ "$BUILD_ONLY" = true ]; then
    exit 0
fi

# Launch local preview server
SITE_DIR="site"
if [ ! -d "$SITE_DIR" ]; then
    echo -e "${RED}Error:${NC} Directory '$SITE_DIR' does not exist."
    exit 1
fi

echo -e "\n${BLUE}======================================================${NC}"
echo -e "${GREEN}${BOLD}  Local ATBOffice Documentation Preview Running${NC}"
echo -e "${BLUE}======================================================${NC}"
echo -e "  Local URL: ${CYAN}http://localhost:${PORT}/${NC}"
echo -e "  Serving:   ${BOLD}${SITE_DIR}/${NC}"
echo -e "  Press ${YELLOW}Ctrl+C${NC} to stop the server.\n"

if [ "$AUTO_OPEN" = true ]; then
    (sleep 0.8 && {
        if command -v open &> /dev/null; then
            open "http://localhost:${PORT}/"
        elif command -v xdg-open &> /dev/null; then
            xdg-open "http://localhost:${PORT}/"
        fi
    }) &
fi

exec python3 -m http.server "$PORT" --directory "$SITE_DIR"
