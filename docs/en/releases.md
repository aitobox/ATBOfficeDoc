# Release Notes

ATBOffice evolves continuously through frequent, focused releases across **Quire**, **Ledger**, and **Lectern** — refining Office file fidelity, editor polish, and cross-platform stability. Every published version is listed newest-first below; click any historical release to expand its notes.

<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10" data-releases-prefix="https://github.com/aitobox/ATBOffice/releases/" data-latest-static-tag="v1.9.0" data-static-count="18" data-lang="en">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">18</span>
      <span class="atb-releases-metric-label">Published Releases</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">v1.9.0</span>
      <span class="atb-releases-metric-label">Latest Version · <span data-metric="latest-date">2027-01-01</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">13 releases</span>
      <span class="atb-releases-metric-label">Past 30 Days</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="https://github.com/aitobox/ATBOffice/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>

## Latest Release

<a id="release-v1-9-0"></a>

???+ info "v1.9.0 · 2027-01-01 · Latest · 3 added · 4 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0)

    **Added**

    - **Embedding**: Other PySide6 applications can show and edit Word, Excel and PowerPoint files in their own windows with `atboffice.embed`, and may leave the shell, the dialogs, the MCP server and the large resource folders out of their build. See `docs/guide/embedding.md`.
    - **All editors**: The document views have a read-only mode, in which people can select, copy, scroll and zoom but change nothing.
    - **Packaging**: Added Windows Inno Setup EXE installer packaging.

    **Fixed**

    - **Ledger (spreadsheets)**: Overtyping a cell, pasting, changing a font, resizing columns and hiding rows in an opened `.xlsx` workbook is saved; such an edit used to be lost when it was the only kind of change made.
    - **Ledger (spreadsheets)**: A value picked from the list of a column's entries (Alt+Down) can be undone.
    - **Lectern (presentations)**: Undo right after opening a table cell for typing no longer empties the cell.
    - **Cross-platform tests**: Fixed tests to pass on Windows and macOS.

## Release History

<a id="release-v1-8-0"></a>

??? note "v1.8.0 · 2026-12-31 · 1 added · 106 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.8.0)

    **Added**

    - **Quire (word processor)**: WordArt made in Word 2010 or later is bent as its Transform preset says: waves, arches, circles and the others Lectern shows.

    **Fixed**

    - **Ledger (spreadsheets)**: A chart sheet stays a chart sheet when the workbook is saved; Excel used to lose it. It is shown without cell headers and gridlines, and refuses cell edits.
    - **Ledger (spreadsheets)**: Workbooks whose parts are named in another case than their relationships say open with all their charts and texts, and charts that store no numbers read them from the cells.
    - **Charts (all editors)**: Series have the automatic colours of Office whatever their order in the file, and value axes show their numbers in the format of the chart, such as degrees, percent or currency.
    - **Ledger (spreadsheets)**: Rows with wrapped numbers are as high as the number shown needs, not up to three times as high.
    - **Ledger (spreadsheets)**: Headers and footers show and print their fonts, sizes, bold, italic, underline and strikethrough. Page Layout view hides the rulers and page margins where the file says so.
    - **Quire (word processor)**: Lines and polygons of older Word files (VML) are where the file puts them, with the text around them, and stay there when saved. Polygons show their fill.
    - **Quire (word processor)**: The gutter of a right-to-left section is at the right.
    - **Quire (word processor)**: Distributed text spreads its letters over every line, the last one too.
    - **Quire (word processor)**: Automatic text turns white only on shading as dark as Word asks for; it stays black on medium colours.
    - **Lectern (presentations)**: A slide with colours mapped its own way, such as a black slide in a white presentation, keeps them when saved. Backgrounds with a gradient use the colours the slide master assigns.
    - **Lectern (presentations)**: Bullets have the colour the file gives them, and an empty paragraph shows no bullet.
    - **Lectern (presentations)**: Text that is turned inside its shape is shown and saved that way, and text in a right triangle stays inside it.
    - **Lectern (presentations)**: Shapes in a group keep their exact place and size when saved, also in groups with very small inner coordinates.
    - **Lectern (presentations)**: 3-D shapes with a wireframe material show only their edges.
    - **Lectern (presentations)**: Shadows keep their skew, alignment and other settings when the slide is saved.
    - **Lectern (presentations)**: The text being edited no longer has a second dashed frame around its lines.
    - **Quire (word processor)**: A table row added or deleted with Track Changes keeps its mark when saved. A deleted row has a pink tint, and accepting or rejecting the change removes or keeps the whole row.
    - **Quire (word processor)**: Shapes in groups of older Word files (VML) that leave a coordinate out are on the page again.
    - **Quire (word processor)**: Several tabs in a row to a stop at the right margin no longer fill line after line with underscores.
    - **Quire (word processor)**: A floating table in a header or footer is where the file puts it, no longer pushes the page text down, and text is set around it.
    - **Quire (word processor)**: Text starts beside a floating table that another table pushed down, not above it.
    - **Lectern (presentations)**: Text keeps and shows round and rectangular gradients, see-through gradient colours, and see-through or dotted outlines, and text that says it has no outline keeps saying so.
    - **Lectern (presentations)**: A shape whose glow has no radius no longer gets a halo when it is shown or saved.
    - **Lectern (presentations)**: Labels in the turned parts of a SmartArt matrix are upright.
    - **Lectern (presentations)**: Text centred in a box that is too low for it runs out above and below alike, not only below.
    - **Lectern (presentations)**: Empty paragraphs are as high as the size the file gives them.
    - **Lectern (presentations)**: A table whose style the file does not describe shows plain lines instead of the fills of the default style, and Medium Style 1 looks as in PowerPoint. The outer line of a table runs past merged cells at its edge.
    - **Lectern (presentations)**: The text of pyramids and other SmartArt that splits a shape and its text has the colour PowerPoint gives it, not white.
    - **Lectern (presentations)**: Charts show the picture or texture behind them and the outline around them in its own width, and keep both when the chart is edited.
    - **Lectern (presentations)**: Turned and stacked text in table cells is shown that way.
    - **Drawing (all editors)**: The funnel shape is a cup with a hollow rim, as in Office.
    - **Lectern (presentations)**: Text columns are filled one after the other, as PowerPoint does, not evened out.
    - **Quire (word processor)**: Charts and SmartArt inside a group of shapes are shown with it, and stay when the group is taken apart.
    - **Quire (word processor)**: A shape type that a file only declares no longer shows as a grey "Picture" box that pushes the text aside.
    - **Pictures (all editors)**: Icons in WMF and EMF pictures, such as the option buttons of a form, are see-through around their shape instead of having black corners.
    - **Quire (word processor)**: SmartArt text shows its bullets and numbers.
    - **Quire (word processor)**: Text in formulas keeps its colour, and a formula with a space beside it stays in line instead of being centred.
    - **Quire (word processor)**: Acute, grave, ring and dot accents in formulas stand as close to the letter as the other accents.
    - **Ledger (spreadsheets)**: Data bars of ranges with negative numbers start at a dashed zero line: negative bars run to the left, in their own colours, and 0 has no bar.
    - **Charts (all editors)**: A doughnut chart with several series shows a ring for each, with its labels, and its hole has the size the file gives it.
    - **Charts (all editors)**: The boxes files put behind chart titles and legends are painted and saved, so white text on them can be read.
    - **Ledger (spreadsheets)**: Captions of check boxes and option buttons are at the right, in the centre, at the top or at the bottom where the file says so.
    - **Charts (all editors)**: Text boxes and arrows drawn on a chart are shown, and stay when the chart is edited.
    - **Charts (all editors)**: Bars and columns have the outline the file gives them, with its colour, width and dashes, in the legend too. Charts in Quire take their colours from the theme of the document.
    - **Quire (word processor)**: The shadow of a shape no longer darkens a see-through fill; it is as weak as the fill.
    - **Quire (word processor)**: Block arcs with a thick outline have no spike at a corner, and the glow round a shape is as strong and as wide as in Word.
    - **Quire (word processor)**: Text boxes with vertical text that grow to fit it show all their lines.
    - **Quire (word processor)**: SmartArt text has the font of the document's theme and is no longer cut off.
    - **Quire (word processor)**: Delimiters such as ∥ and 〈 〉 in formulas do not run into what they enclose.
    - **Lectern (presentations)**: Shapes filled with a picture keep and show its recolouring, such as grayscale or black and white, and its crop.
    - **Lectern (presentations)**: Charts of Office 2016, such as a waterfall, are still charts after the slide is saved; only their preview picture was left.
    - **Lectern (presentations)**: A SmartArt Cycle Matrix without a stored drawing is laid out as in PowerPoint, with four quarters and a card of bullets for each.
    - **Lectern and Quire**: Each paragraph of WordArt round a circle has a circle of its own.
    - **Lectern (presentations)**: A paragraph that says it has no bullet no longer inherits one, also after its text is edited.
    - **Lectern (presentations)**: A soft edge fades lines and their arrowheads too; a thin line with a wide soft edge is not seen, as in PowerPoint.
    - **Ledger (spreadsheets)**: Data bars with a gradient end in a pale tint of their colour, as in Excel, no longer in white.
    - **Ledger (spreadsheets)**: The text of a header ends at its filter button instead of running on behind it. Cells in Tw Cen MT or Futura Lt BT get a narrow font where these are missing, so their text fits its column.
    - **Charts (all editors)**: A title or legend that was moved by hand is shown there and stays there when saved.
    - **Ledger (spreadsheets)**: On a sheet with data, Page Layout view asks for data only on the empty page under the pointer or with the active cell.
    - **Charts (all editors)**: Charts with round corners show them, and the boxes of titles and legends show their shadows; both are kept when saved.
    - **Quire (word processor)**: Text boxes with Mongolian vertical text show it from top to bottom, in lines that follow each other from left to right.
    - **Quire (word processor)**: Text and tables in triangles, ellipses and diamonds stay inside the shape.
    - **Quire (word processor)**: A tab stop of a style that a paragraph clears no longer moves its text.
    - **Quire (word processor)**: Shapes with 3-D rotation, depth, contour, bevel or wireframe look like solids.
    - **Quire (word processor)**: WordArt of older Word files (VML) that is filled with a picture shows it instead of being white on white.
    - **Charts (all editors)**: The outlines of the chart area and the plot area have the width, colour and dashes the file gives them. Data labels show the filled and shadowed boxes behind them.
    - **SmartArt (all editors)**: Equation and Diverging Radial diagrams saved without a drawing have their own shapes instead of a list of bars; in Quire and Ledger Vertical Block List diagrams do too.
    - **Quire (word processor)**: Text with a 3-D format shows its contour and bevel.
    - **Quire (word processor)**: Text a document puts in its footnote separator is shown between the page and its footnotes.
    - **Ledger (spreadsheets)**: Text boxes and shapes show the underlines of their text (double, heavy, dashed, wavy and the others) in the colour the file gives them, and keep them when saved.
    - **Ledger (spreadsheets)**: Letters of text boxes and shapes stand closer together or further apart where the file says so.
    - **Ledger (spreadsheets)**: A PivotTable in compact form with the style Light 22 has bold headers and row labels in a grey grid, as in Excel.
    - **Ledger (spreadsheets)**: PivotTable headers show a funnel when their field is filtered and an arrow when it is sorted. The [-] button of a number or date stands beside it, and such an item is at the right edge of its cell.
    - **Charts (all editors)**: Data labels of line charts that were moved by hand keep off the frame of the chart, and wide ones are broken into lines, as in Excel.
    - **Quire (word processor)**: A page background with a two-colour pattern has the colours of the file and repeats at its own size, instead of a black and white picture stretched over the page.
    - **Charts (all editors)**: Area charts show their data labels, and the value axis of 100% stacked charts ends at 100%.
    - **Quire (word processor)**: The glow and shadow of a group of shapes are shown, and a shadow given to a group is saved.
    - **Quire (word processor)**: Borders a table states are drawn where a cell side is "none" without a width, as Word does.
    - **Quire (word processor)**: Horizontal lines of older Word files (VML) are as wide as the text, or the share of it the file asks for.
    - **Quire (word processor)**: Tall brackets in equations no longer touch what follows them, and the limits of sums keep off the lines above and below.
    - **Lectern (presentations)**: Outlines with a gradient are shown and saved with it, and see-through text stays see-through.
    - **Lectern (presentations)**: Text that is to stay upright is level in a turned shape, also while it is edited, and the text of arrow callouts stays in their box.
    - **Lectern (presentations)**: 3-D shapes under an isometric camera are tilted and lit as in PowerPoint, and the sides of a 3-D shape have the colour of its outline.
    - **Lectern (presentations)**: The SmartArt layouts Accent Process and Continuous Block Process look as in PowerPoint.
    - **Charts (all editors)**: The legend beside stacked columns lists the series from the top of the columns down, and chart titles keep their line breaks.
    - **Ledger (spreadsheets)**: Where the midpoint of a three-colour scale equals its lowest or highest value, cells have the colour of that end, as in Excel.
    - **Charts (all editors)**: 3-D bars and columns on a date axis stand where their dates are, with room for the months between them, and blank points no longer leave a flat box.
    - **Charts (all editors)**: Single bars of a turned 3-D bar chart keep a colour of their own, and see-through colours of single bars and columns are shown and kept.
    - **Quire (word processor)**: Strict Open XML documents stay Strict in every part when saved; Word used to refuse them as damaged. Files saved that way before are mended by saving them again.
    - **Quire (word processor)**: Page backgrounds with a pattern have their two colours the right way round.
    - **Quire (word processor)**: Shapes and text boxes of older Word files (VML) show their gradients, and their slanted, double and embossed shadows.
    - **Quire (word processor)**: An empty text box that fits its text no longer hides what lies behind it.
    - **Charts (all editors)**: Stacked 3-D area charts are shown in perspective and stay 3-D, and the legend beside stacked areas lists the series from the top down.
    - **Quire (word processor)**: A table column is wide enough for a table nested in it.
    - **Lectern (presentations)**: Picture bullets are shown and kept when saved; they used to turn into dots.
    - **Lectern (presentations)**: The SmartArt layouts Picture Accent Blocks and Table List look as in PowerPoint.
    - **Drawing (all editors)**: 3-D shapes under an off-axis isometric camera are tilted and show the right sides, also through an opening.
    - **Lectern (presentations)**: 3-D shapes have the light PowerPoint gives them under a turned harsh light and in perspective facing left.
    - **Lectern (presentations)**: WordArt is saved without settings the file did not have, spaces after it take up room as in PowerPoint, and text in a missing Arial Black is as wide as it should be.
    - **Charts (all editors)**: The bars side by side in a horizontal bar chart, and the legend beside them, run from the bottom up as in Excel. Large or bold labels stand past the end of their bar, not on it.
    - **Charts (all editors)**: A legend with a size of its own sets its lines closer before it leaves entries out.
    - **Ledger (spreadsheets)**: A table heading whose cell is empty shows the name of its column.
    - **Ledger (spreadsheets)**: Numbers in the Text format stand at the left of their cell.
    - **All editors**: Opening a file in an open window makes that window active and gives the document the keyboard, so the blinking caret shows where a toolbar box or another window had it before. Quire shows the start of the opened document instead of the scroll position of the one before.
    - **macOS**: Restored the blinking text caret after opening files on macOS.
    - **Tooling & Docs**: Added CDN asset links, interactive GUI CRUD checks, and the `atb-office-anything-diff` skill, and updated the cross-platform download/installation guide and documentation.

<a id="release-v1-7-0"></a>

??? note "v1.7.0 · 2026-12-27 · 4 added · 57 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.7.0)

    **Added**

    - **AI assistants (MCP)**: The downloads now contain the MCP server, and `atboffice --mcp` is the one command a client needs: it works in the running ATBOffice when that allows it, and on files otherwise; `--headless` always works on files.
    - **AI assistants (MCP)**: Tools > AI Assistant (MCP) Console starts and stops the server, shows every call an assistant makes and can undo its latest step, has ready-to-paste settings for Claude Desktop, Cursor, Antigravity and Claude Code with a connection test, and lists the open documents. A field in the status bar of every window shows the server's state and the call in progress.
    - **AI assistants (MCP)**: Assistants can create documents, export them as PDF, PNG or any format the editor saves, and read a document's outline and selection in one call. Word and PowerPoint documents an assistant opened can be shown in a window, as workbooks could.
    - **AI assistants (MCP)**: A setting restricts assistants to the documents that are open. An assistant never replaces another file without saying so.

    **Fixed**

    - **Lectern (presentations)**: Pictures that fill a slide background or a shape keep their transparency and their tiles, on the slide and in the saved file; they used to become opaque and stretched.
    - **Lectern (presentations)**: Text filled with a picture shows and keeps the picture instead of a gradient, and WordArt with a "Transform" effect fills its shape as in PowerPoint.
    - **Lectern (presentations)**: Turned shapes in a group that was stretched unevenly have their right size and place.
    - **Lectern (presentations)**: Table rows are tall enough for text that wraps, the table's own fill is saved, and header text set to not bold stays that way.
    - **Lectern (presentations)**: Right-to-left paragraphs have their bullet at the right and stay right-to-left when saved.
    - **Lectern (presentations)**: Curved connectors with three or four bends are drawn as curves instead of boxes.
    - **Lectern (presentations)**: The SmartArt Multidirectional Cycle shows rounded boxes and arrows that point both ways.
    - **Quire, Ledger and Lectern**: Charts that mix areas, columns and lines show all their series, each on the axis the file gives it. In Ledger, editing a cell no longer replaces such a chart with an area chart when the workbook is saved.
    - **Quire, Ledger and Lectern**: Lines in a mixed chart have the markers and width of the file, or none, and the axis at the right labels every step.
    - **Ledger (spreadsheets)**: A sheet saved with a cell far to the right selected opens at column A, as in Excel.
    - **Ledger (spreadsheets)**: The outline shows no buttons for groups inside a collapsed group.
    - **Ledger (spreadsheets)**: Captions of check boxes, buttons and other form controls have the font, size, colour and style of the file.
    - **Ledger (spreadsheets)**: While an AutoFilter is on, the row numbers it leaves are blue, as in Excel.
    - **Quire (word processor)**: Right-to-left tables show their first column at the right, and the ruler, column dragging and Insert Column follow what is shown.
    - **Quire (word processor)**: Endnotes are numbered i, ii, iii unless the file says otherwise, and the text of a footnote or endnote starts with its number.
    - **Quire (word processor)**: Columns with "Line between" have the line on the page, not only in the dialog's preview.
    - **Quire (word processor)**: Paragraph borders with a shadow show it.
    - **Quire and Lectern**: The Wingdings frowning face, neutral face and raised hand show as such; the frowning face was a bullet.
    - **Quire (word processor)**: Page backgrounds with a "from center" gradient repeat across the page as in Word.
    - **Lectern (presentations)**: Decks with an embedded WAV sound open in PowerPoint again after saving; the sound used to be saved as a plain picture.
    - **Lectern (presentations)**: Glows and shadows in a theme colour are drawn in that colour and keep it when saved, instead of turning black.
    - **Lectern (presentations)**: Charts with a theme of their own use its colours.
    - **Quire, Ledger and Lectern**: Dates and formatted numbers along a chart's category axis show as such instead of as serial numbers, turned when they do not fit, and area charts are solid unless the file makes them see-through.
    - **Quire, Ledger and Lectern**: Radar charts label their value axis, keep category labels clear of the web, have solid rings, and show a line in the legend.
    - **Lectern (presentations)**: Undo takes back a command such as New Slide in one step; an extra "Edit" step used to come first.
    - **AI assistants (MCP)**: Saving a password-protected document from an assistant keeps it protected, and a document is found in its window even before the first command has run in it.
    - **Quire (word processor)**: Underlines with a colour of their own are drawn in it, and saving keeps the colour and its theme colour.
    - **Quire (word processor)**: Right-to-left paragraphs are on the side Word puts them when the alignment and the direction come from different places, such as a style and the paragraph.
    - **Quire (word processor)**: Text in table cells can run up or down the page, with the caret, clicks and selection following it, and rows of empty cells are as low as in Word.
    - **Quire (word processor)**: Vertically merged cells show the borders of every row they span.
    - **Quire (word processor)**: A document that starts on an even page starts on page 2, without a blank page or swapped headers and footers later on.
    - **Quire, Ledger and Lectern**: Charts of Strict OOXML files show their own data instead of a sample chart.
    - **Ledger (spreadsheets)**: Shapes and pictures turned by about 45 degrees or more keep their size, from the file, while they are turned and in the saved file. The handles of a turned object are at its own corners and sides, and it is turned on paper too.
    - **Ledger (spreadsheets)**: Colours some programs write with an alpha byte of 0 are no longer invisible, and "Shrink to fit" makes text smaller instead of cutting it off.
    - **Ledger (spreadsheets)**: Text that runs down is at the right edge of its cell unless aligned otherwise, and rotated text wraps and keeps its line breaks.
    - **Ledger (spreadsheets)**: The red mark of a comment is in the corner of a merged cell, any part of which shows the comment. Equations in shapes are drawn, and stay in the file when a drawing is changed.
    - **Lectern (presentations)**: WordArt sized to its shape keeps that size when saved instead of shrinking to 18 points, and arched text shows each line on its own arc, with its gradient and outline. Editing the text of such a shape no longer removes its "Transform" effect.
    - **Lectern (presentations)**: Black and white pictures use and keep the threshold of the file; it was always 50%.
    - **Lectern (presentations)**: SmartArt organization charts show their levels and assistants as in PowerPoint, and the connector lines of SmartArt diagrams are drawn.
    - **Lectern (presentations)**: Shapes with soft edges fade out towards their edges.
    - **Lectern (presentations)**: Glows are as wide as in PowerPoint; they used to spread about three times as far.
    - **Ledger (spreadsheets)**: Workbooks that do not say which program calculated them are calculated when opened, instead of showing placeholder results such as 0.00; results from linked workbooks stay.
    - **Ledger (spreadsheets)**: Saving keeps split windows, the first cell of frozen panes and the selection of every pane.
    - **Quire, Ledger and Lectern**: 3-D line charts whose series have no outline show their lines instead of an empty grid.
    - **Quire, Ledger and Lectern**: Vertical axis titles of stacked letters are drawn that way, and 3-D charts show the title of their depth axis.
    - **Ledger (spreadsheets)**: Conditional formats draw and keep their borders, and headers and footers have the colours of the file in Page Layout view and in print.
    - **Quire (word processor)**: Documents with grouped shapes of older Word versions are saved with one copy of the group; each save used to add more, with wrong sizes.
    - **Quire (word processor)**: Elbow connectors of older Word versions are lines with their arrow heads instead of white boxes, and shapes take the fill, outline and form their type gives them.
    - **Quire (word processor)**: Text outlines may be gradients, double and dashed, and leave the letters clear.
    - **Quire (word processor)**: Glows stay close to the letters, slanted text shadows are drawn, and text reflections fade as in Word. Glows of text in Ledger are tighter too.
    - **Quire (word processor)**: Double, triple, thick-thin and thin-thick borders of tables, paragraphs and pages are drawn as separate lines.
    - **Lectern (presentations)**: WordArt keeps its 3-D look when saved, and is drawn turned, extruded, outlined and bevelled. The "Curve" transforms have PowerPoint's curves, in Quire too.
    - **Lectern (presentations)**: Text without a size of its own takes PowerPoint's default size and is saved without one, so it no longer shrinks. Vertical text with centred columns stands in the middle of its shape.
    - **Lectern (presentations)**: SmartArt Vertical Box Lists show bars on frames, and a Basic Block List shows its sub-items as bullets. The lowest boxes of an organization chart hang in a column.
    - **Quire, Ledger and Lectern**: The equal and not-equal shapes follow their adjustments, and clouds have PowerPoint's outline.
    - **Lectern (presentations)**: Tables show their outer shadow. Shapes with a bevel have lit rims, and text in a cloud wraps inside it.
    - **CI & Docs**: Bounded `zypper` retries and skipped `publish-release` on cancelled jobs in release CI, and added/updated MCP user guide documentation.

<a id="release-v1-6-0"></a>

??? note "v1.6.0 · 2026-12-26 · 3 added · 8 changed · 30 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.6.0)

    **Added**

    - **Quire (word processor)**: Formulas show accents, bars, braces, limits and equation arrays, which used to stay invisible.
    - **Lectern (presentations)**: Reflections and glows of shapes, pictures and text are shown; they used to be kept in the file only.
    - **Quire (word processor)**: WordArt of older Word documents is drawn in its shape, such as an arch, a wave or a triangle, instead of as plain text.

    **Changed**

    - **Quire (word processor)**: Long documents with many sections open much faster; a 338-page book takes 4 seconds instead of 30.
    - **Quire (word processor)**: Comment balloons stand on a pale strip beside the page. Long comments are shortened so that all of them fit, with "..." where text is left out.
    - **Quire, Ledger and Lectern**: Flat bar and column charts keep the gap width and overlap of the file.
    - **Ledger (spreadsheets)**: Large workbooks full of formulas respond at once. The first edit after opening a file, undo, redo, paste and fill recalculate only what depends on the cells they change. In a workbook with 118,000 formulas an edit takes under 0.1 seconds; it used to take minutes. Results stored in the file stay on show until something they depend on changes, unless the file asks for a full calculation.
    - **Ledger (spreadsheets)**: Commands a protected sheet does not allow are greyed out, according to the permissions the sheet was protected with.
    - **Quire, Ledger and Lectern**: Chart titles and legends without a colour of their own are black, and 3-D bar charts in perspective fill their chart area as in Excel.
    - **Quire, Ledger and Lectern**: Ribbon groups close up before any of them folds away. In Ledger, the Insert, AutoSum, Fill and Clear buttons on the Home tab show their names.
    - **Lectern (presentations)**: Presentations with large embedded fonts open several times faster; the fonts are unpacked once the slides are on the screen.

    **Fixed**

    - **Updates**: The update window no longer crashes the application now and then when an update fails or is cancelled, nor when Esc is pressed during a download; Esc cancels the download. Closing the window during a download no longer freezes it for five seconds.
    - **Ledger (spreadsheets)**: Formulas that use a defined name, a table column or a sheet name in different upper or lower case follow every edit, not only the first one.
    - **Ledger (spreadsheets)**: Typing into a protected cell shows the warning once instead of once per key, and in the Ribbon the warning points to Review > Unprotect Sheet.
    - **Ledger (spreadsheets)**: The vertical ruler of Page Layout view is no longer blank when the selected cell is on a page out of view.
    - **Ledger (spreadsheets)**: Text in a Chinese font that is not installed is shown in a serif face, as in Excel.
    - **Quire (word processor)**: Tab and Shift+Tab move between table cells again instead of leaving the document, also in nested tables.
    - **Quire and Lectern**: SmartArt text on shapes that lie on their side reads level and stays inside them.
    - **Quire (word processor)**: The space between Chinese characters and Latin text or digits is shown, dot leaders line up, thin character borders are grey, and the labels of Page Setup no longer show "&".
    - **Quire, Ledger and Lectern**: Clouds, cloud callouts, bevels, suns, multidocument symbols and double arrow callouts are filled solid instead of showing white holes.
    - **Lectern (presentations)**: Curly quotes in vertical Chinese text lie on their side and take half a character, so columns break where PowerPoint breaks them.
    - **Lectern (presentations)**: A new slide shows the prompts of its layout in the layout's own style, so they can be read on dark designs, and typing starts in that style. An object that only touches an empty placeholder's prompt no longer hides it.
    - **Lectern (presentations)**: The status bar shows the name of the theme instead of "Master slideMaster1".
    - **Lectern (presentations)**: Presentations with a video or sound open in PowerPoint again after saving. The poster's crop and the play and pause actions are kept.
    - **Lectern (presentations)**: Pictures in a placeholder take their place, size and shape from the layout, and stay in the placeholder when saved.
    - **Lectern (presentations)**: Saving keeps the diagonal borders, line details and theme colours of table cells. Changing one border or the shading leaves the rest as it was.
    - **Lectern (presentations)**: Numbered lists go on after an indented paragraph without a number. Saving no longer writes the theme's font into text that follows the theme, and keeps the fonts of bullets.
    - **Lectern (presentations)**: A bullet stays on the line of its text when the first word is wider than the line, and date fields with a format of their own show the text of the file.
    - **Quire, Ledger and Lectern**: 3-D column charts with a depth axis are drawn in perspective as in PowerPoint: thinner columns that leave the rear series visible, series names along the depth axis, and fewer steps on the value axis.
    - **Quire (word processor)**: Page borders with a shadow show it, and keep it when the document is saved.
    - **Quire (word processor)**: Drop caps are as wide as their letters and stand beside the text or in the margin, instead of on top of the text.
    - **Quire (word processor)**: Phonetic guides that Word stored as a field are shown together with their text, which used to be missing. The offset of a guide above its text is kept to.
    - **Quire (word processor)**: Text watermarks from Word fill their shape in one line; of a Chinese watermark only the first character used to show.
    - **Ledger (spreadsheets)**: Workbooks with array formulas open in Excel again after an edit; Ledger no longer mistakes the results of such a formula for other data and shows #SPILL!.
    - **Ledger (spreadsheets)**: SmartArt on a sheet is shown instead of a sample chart, and stays SmartArt when it is moved.
    - **Ledger (spreadsheets)**: Gradient and hatched cell fills and diagonal borders are shown, and kept when the cell is edited. Excel keeps the formatting of rich text saved by Ledger, and colour codes no longer show in page headers.
    - **Quire, Ledger and Lectern**: 3-D pie charts are drawn in 3-D with their slices pulled out, and show labels that were typed in or moved by hand. Narrow slices have their labels beside the pie.
    - **Ledger (spreadsheets)**: Data bars with automatic ends start at zero, so the smallest value has a bar too. Workbooks whose conditional formatting was changed can be saved again.
    - **Ledger (spreadsheets)**: Comments that stay open stand where Excel put them instead of covering the cells beside theirs.
    - **Quire, Ledger and Lectern**: Scatter and bubble charts show upright gridlines.
    - **Updater & Packaging**
      - Gave the update dialog's thread one owner.
      - Ensured bundled fonts and package files are world-readable for macOS App Store validation (`ITMS-90255`), and included hidden artifact files while guarding optional release uploads in CI.

<a id="release-v1-5-0"></a>

??? note "v1.5.0 · 2026-12-25 · 8 added · 19 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.5.0)

    **Added**

    - **Ledger (spreadsheets)**: Excel 97–2003 workbooks (`.xls`) open with much more of their content
      - Formulas, all defined names and sheet protection. Saved results stay on show until something they depend on changes. Formulas that refer to other workbooks, DDE links and data tables are kept as values.
      - Conditional formats, data validation and AutoFilter.
      - Pictures, basic shapes, text boxes, groups, charts and chart sheets. PivotTables remain values, and freeform shapes are left out.
    - **Corpus audit**: `scripts/run_corpus_audit.py --compare-libreoffice` reports what LibreOffice keeps of each file and ATBOffice drops.
    - **Quire (word processor)**: Word parity, round 7
      - References: Insert Citation, Manage Sources and Bibliography, in the APA style. The sources are saved where Word keeps them. Documents with another citation style keep the text of their citations.
      - References: Mark Entry (Alt+Shift+X) with subentries, cross-references and Mark All, and Update Index. Insert > Index now fills in the entries and their pages.
      - Mailings: a Record box to go to a recipient, Update Labels, and Check for Errors.
      - File > Customize Toolbar: choose the commands of the Quick Access Toolbar and their order.
    - **Lectern (presentations)**: Fonts embedded in a presentation are used while it is open, also those PowerPoint compressed. An installed font of the same name is preferred.
    - **Ledger (spreadsheets)**: Excel parity, round 6
      - Insert > Sparklines: line, column and win/loss charts inside cells. Sparklines of opened files are now shown and printed, and move with their cells.
      - Review: Traditional to Simplified, Simplified to Traditional and Chinese Conversion for the selected cells or the whole sheet. Formulas stay as they are.
      - Format Text Effects (outline, shadow, glow and reflection) for the text of shapes and for chart titles.
      - File > Customize Toolbar: choose the commands of the Quick Access Toolbar and their order.
    - **Quire (word processor)**: Word parity, round 6
      - File > Protect Document: Mark as Final, Encrypt with Password, and Restrict Editing to reading. A protected document refuses edits from people and agents until the protection is taken off. A restriction with a password is kept in the file but does not lock the document.
      - Insert: Cover Page with three designs, Quick Parts (document properties and saved text), and a Signature Line to sign on by hand.
      - Review: Translate opens the selection or the whole document on the Google Translate website, after saying so, and puts the pasted translation into the text.
      - Mailings: Highlight Merge Fields, Rules (If...Then...Else, Next Record, Ask), Match Fields and Find Recipient.
    - **Quire (word processor)**: Tables and text wrapping as in Word 2010
      - Edit Wrap Points: drag, add and delete the points text wraps around. Through wrapping lets text into the open areas of a picture.
      - Table Properties: Text Wrapping and a Positioning dialog for tables with text around them.
      - Format Object: Move object with text, Lock anchor, Allow overlap and Layout in table cell. Layout Options has Move with text, Fix position on page and See more.
      - Home: Phonetic Guide, Enclose Characters, and Asian Layout with Combine Characters, Two Lines in One and Fit Text. Files that already have them now show them.
      - Review: Traditional to Simplified, Simplified to Traditional and Chinese Conversion for the selection or the whole document.
      - Review: Compare shows the differences between two files as tracked changes in a new document. Text and table cells are compared; formatting, headers, footers and notes are not.
      - Drawing Tools: Text Fill, Text Outline and Format Text Effects (shadow, glow and reflection) for the text in shapes.
    - **Ledger (spreadsheets)**: Text Fill, Text Outline and Text Effects for shapes and text boxes. Share Workbook explains that a workbook has one editor at a time and offers Track Changes instead.

    **Fixed**

    - **Quire (word processor)**: Word files keep more when they are saved
      - Page references and tables of contents keep the page numbers of the file until you update fields. Before, a missing bookmark turned them into an error text. `\* roman` page numbers are lower case.
      - Right-to-left tables, vertical text in cells, emphasis marks, outline, shadow, emboss and similar character formatting, and settings that switch a style's formatting off.
      - Pictures inside text boxes stay in line with the text and keep their size.
      - Tracked paragraph formatting can be accepted or rejected, ranges people may edit in a protected document are kept, and a table inside a paragraph is no longer lost.
    - **Ledger (spreadsheets)**: Conditional formats for whole columns no longer make a sheet slow, and large `.xls` files open about three times faster. Dates of `.xls` files are numbers with their own format. A print area of several ranges and "ignore blank" turned off in data validation survive a save.
    - **Ledger (spreadsheets)**: The space between two ranges gives the cells they share, as in Excel (`B:B 3:3`); before, whole columns and rows made Ledger hang. Bond functions without a settlement date no longer calculate forever, and a formula that now gives an empty text no longer shows the old result from the file.
    - Files with the wrong extension open by their content, for example an `.xlsx` workbook named `.xls`, and Save As offers the right name. OpenDocument files get a message that says what they are. Workbooks with a Word object in them are no longer refused as Word documents.
    - The weekly corpus audit checks its files again; it had found none and passed.
    - **Ledger (spreadsheets)**: Excel parity, round 7
      - After you go to another sheet and save, only that sheet's tab is selected. Before, Excel could open the file with both sheets grouped and edit them together.
      - On displays at 200%, rows in 宋体, 新細明體, 微软雅黑 and Times New Roman and the row headers have the size Excel gives them. Heights stated in the file are saved unchanged.
      - A wrapped cell whose text fits on one line no longer gets a row two lines high.
      - Page Layout view has a vertical ruler, and both rulers follow the page of the active cell and mark the selected cells. Pages without data show "Click to add data".
      - A page setup that states no paper size is for Letter paper, as in Excel, no longer A4.
      - The levels of a compact PivotTable step right together with their [-] buttons.
      - Horizontal 3-D bar charts in perspective use the gap width of the file and have light side faces.
    - **Quire (word processor)**: The space before a paragraph at the top of a page is kept where Word keeps it: at the start of the document, after a next-page section break, and, in documents of Word 2010 and older, with Page break before. After the last two, the space after the previous paragraph is taken off it.
    - **Quire (word processor)**: Word parity, round 7
      - Saving keeps page numbering, the kind of section break, form protection, text direction, vertical alignment and the paper code of a section.
      - Saving keeps theme fonts and theme colours, "do not check spelling", bold and italic of complex scripts, right-to-left marks and an alignment to the left that overrides the style. It no longer writes a language into every run or cell margins into every table.
      - The lines above footnotes and endnotes keep their formatting.
      - Wrapped lines of lists line up with the first word when the file cancels a first-line indent in characters.
      - Balloons of formatting changes have the colour of the author's other changes, and margin marks keep off a heading with a border.
      - Merge to New Document and Merge to Printer gave an empty document. Merged letters now keep their tables, pictures and notes.
      - A page number format chosen in Insert > Page Numbers is now used and saved.
      - Styles that Quire adds to an opened file, such as those of a table of figures, are saved with it.
    - **Lectern (presentations)**: PowerPoint parity, round 7
      - Embedded and linked files (OLE objects) stay in the presentation when their slide is edited, and show their preview picture.
      - Reflections, inner shadows, soft edges, blurs and text glows are kept when a slide is edited. They are not drawn yet.
      - Straight and custom connectors stay connectors when a slide is edited, and keep their theme effect.
      - EMF pictures with a border made of lines and curves are no longer covered by it, and the tops of tall letters are no longer cut off.
    - **Ledger (spreadsheets)**: Excel parity, round 6
      - Saving keeps an empty workbook protection element, the zoom of every view, right-to-left sheets and the gridline colour. A newly protected sheet states only what differs from the defaults, and a protected sheet that does not mention objects lets them be edited, as Excel does.
      - On screens at 200%, columns of workbooks in DengXian and automatic rows in Microsoft YaHei and Trebuchet MS have Excel's size.
      - Round icons of icon sets are shaded, the labels of 3-D bar charts keep Excel's distance, and an edited chart keeps the colour and shadow of its title.
    - **Quire (word processor)**: Word parity, round 6
      - Saving keeps automatic table widths, No Wrap and Hide End-of-Cell Mark of cells, and cell shading that only takes the shading of the style away.
      - Saving keeps the exact fonts of a run. It no longer adds SimSun and Times New Roman to runs that did not name them. Web-hidden text and bookmarks between paragraphs, rows and cells are kept as well.
      - Footnotes and endnotes keep the number in front of their text when the file is opened in Word.
      - Comment shading covers exactly the commented text, without gaps between words, and leaves list numbers out.
      - No piece of a margin mark shows between the lines of a header.
      - Large documents open and save in about half the time.
      - A mail merge with recipients left out no longer uses the data of the wrong ones, and an IF field keeps the merge field it compares.
    - **Lectern (presentations)**: PowerPoint parity, round 6
      - ActiveX controls stay live controls when their slide is edited, also when they are moved, resized or renamed. They were saved as pictures.
      - Pictures, video and audio nobody touched are no longer written a second time on each save.
      - Gradient fills are mirrored with flipped shapes.
      - Characters of distributed vertical text are no longer cut, and a line that starts with small text is as high as its largest text.
      - Tw Cen MT is shown in Arial where it is not installed, on Windows too.
    - **Quire (word processor)**: The caret below tables, floating tables and wrapping in cells
      - A table inserted before a page break or at the end of a section has a paragraph below it on the same page. Double-click below a table that ends its page to start one there.
      - Clicks beside and below a table with text around it go to the text, not into the table.
      - Up and Down cross tables in headers, footers, footnotes and text boxes, and tables over three or more pages, row by row. Tables in footnotes are now shown.
      - Text in a cell wraps around a picture in it that is placed from the margin, and a picture in a cell stays where it was when it gets text wrapping.
      - Text above a floating table, or above a table with a picture that reaches higher, wraps around it.
      - Objects that may not overlap are kept apart in front of and behind text too, also when only one of the two forbids it, and by what they cover once turned.
    - **Quire (word processor)**: Tables and text wrapping as in Word 2010
      - A table always has a paragraph after it, so typing can go on below. A table inserted in the middle of text splits the text, and one inserted in a cell is nested in it.
      - Up and Down go through tall and centred cells line by line and out of the table. They no longer stop at the start of a wrapped line.
      - Enter at the start of a table that begins the document makes room above it, and Ctrl+Shift+Enter splits the table.
      - Clicks in nested tables, and to the right of a picture with text on both sides, land where they should.
      - Text above a picture's anchor wraps around the picture too, and a paragraph that moves to the next page wraps around its picture there.
      - Text in table cells wraps around pictures in the cell. Pictures that may not overlap are kept apart, and positions relative to a character, a line or the inside margin are followed.
      - Columns of an automatic table without stated widths are as wide as their contents.
    - **Quire (word processor)**: Word parity round 5
      - Saving keeps the document grid, so line spacing and table rows no longer shrink when Word opens the file.
      - Paragraph spacing set to 0 stays 0 instead of falling back to the style.
      - Table rows that start further in or end earlier keep their offset, and automatic cell widths are kept.
      - Character borders are drawn as one whole box, also around text that has no other formatting.
      - Shaded table cells and shaded text no longer show faint light lines.
      - Text effects of Word 2010 survive a save.
      - A phonetic guide wider than its text no longer overlaps the text beside it.
      - Rejecting an inserted paragraph no longer gives its formatting to the next one.
    - **Ledger (spreadsheets)**: Excel parity round 5
      - Excel 2010 opens workbooks that came without a theme again after Ledger saved them, and new workbooks have a valid theme.
      - Columns nobody resized keep their exact width in the file, and hidden columns keep the width they are shown at again.
      - Row heights on high-resolution screens and the height of the column headers match Excel, so sheets no longer drift up or down.
      - Gridlines and the shade over selected cells have Excel's colours. Printed gridlines are unchanged.
      - PivotTables: report filters have their shading and button, grand total columns are not bold in the light styles 15–21, and header text is no longer cut off beside an empty cell.
      - Permissions stored for a sheet that is not protected are kept when the sheet is edited.
    - **Lectern (presentations)**: PowerPoint parity round 5
      - Charts and SmartArt that nobody edited keep their parts unchanged when another object on the slide is edited. Copies on the same or another slide keep their full content too.
      - Edited scatter and bubble charts keep one colour per series, a numeric X axis, and fixed axis limits.
      - Pictures shown much smaller than they are, such as ActiveX control previews, no longer lose thin strokes.
      - An empty placeholder with the layout's own prompt has a thin solid frame, and text in Tw Cen MT is shown in Arial where the font is missing, as in PowerPoint.
    - **Bundled CJK Fonts**: Bundled open-source SIL OFL CJK fonts via a verified fetch manifest.
    - **Build, Packaging & Docs**
      - Added multi-distro Linux packaging, smoke tests, and repo publishing to the release workflow, updated Linux/AUR maintainer email and contact email, and added a cross-platform download and installation guide.
      - Added low-risk, cross-editor sharing, and layout rules to `AGENTS.md`, and restricted corpus audit workflow token permissions.

<a id="release-v1-4-0"></a>

??? note "v1.4.0 · 2026-12-24 · 3 added · 10 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.4.0)

    **Added**

    - **Quire, Ledger and Lectern**: Functions that the editors share now look and work the same in each of them
      - Insert Table: Lectern uses Quire's dialog, with AutoFit and a remembered size, and opens the first cell for typing.
      - Table Tools: the same style options, Delete, AutoFit, Split Cells and nine cell alignments in Quire and Lectern.
      - Zoom: one dialog with presets, a typed percentage and the fits that suit the editor.
      - Shapes: one gallery with the same shapes, connectors and arrows.
      - Drawing and Picture Tools: the same menus for fill, outline, dashes, effects, quick styles, corrections, rotation, order and Compress Pictures.
      - Selection pane: one pane with check boxes, Show All, Hide All, Rename and moving several objects at once. Ledger can now hide objects, and keeps this and the objects' names and order in the file.
      - Drawing toolbar: the same line, dash, arrow and shadow choices as the ribbon, with the current one checked. Arrows are also in the Shape Outline menu, and Ledger's toolbar has a line colour button.
      - Hyperlink: Quire can edit and remove a link; Lectern can link to a slide.
      - Lectern: Quire's Font dialog and line spacing menu, Paste Special, Delete All Comments and Reject All.
      - Quire: Delete, Previous and Next for comments.
    - **Ledger (spreadsheets)**: Excel parity round 4
      - Chart Tools: Drop Lines, High-Low Lines, Up/Down Bars, and chart templates (`.crtx`) to save and apply.
      - Review: Allow Users to Edit Ranges, with passwords, and Track Changes for the open workbook.
      - Data: Connections and Edit Links (change source, break link).
      - Drawing Tools: Edit Shape. Page Layout: Theme Effects.
    - **Quire (documents)**: Word parity round 4
      - References: Add Text, Next Footnote, Show Notes, Insert Table of Figures and Update Table.
      - Picture Tools: Corrections, Artistic Effects, Remove Background and Picture Layout.
      - Drawing Tools: Create Link lets text run on from one text box into another.
      - An Align menu on Page Layout, Picture Tools and Drawing Tools, with Distribute.

    **Fixed**

    - **Lectern (presentations)**: Tab moves to the next table cell instead of typing a tab character; table borders stay on the table on screen; visiting a cell leaves nothing to undo.
    - **Quire (documents)**: Hyperlink ScreenTips are read and saved; links that were just added are drawn in the link colour.
    - **Quire (documents)**: Dashes and arrowheads of lines from older Word documents (VML) are shown, and arrowheads that were changed are saved.
    - **Quire, Ledger and Lectern**: Every new shape gets a name of its own, such as "Rectangle 2".
    - **Ledger (spreadsheets)**: Shapes that were just drawn show their shadow, glow and outline dashes before the workbook is reopened.
    - **Ledger (spreadsheets)**: Excel parity round 4
      - Comments keep their place, size and rich text when a workbook is saved; new ones appear beside their cell.
      - PivotTable styles Light 15–28 look as in Excel 2010, and header text stays clear of the filter button.
      - Page Layout view shows separate sheets of paper and dims the pages with nothing to print.
      - On scaled displays, columns are as wide as Excel makes them there, so charts and shapes cover the same cells.
      - Changes to a chart that came with the file, such as its type, legend or colours, are saved.
      - Comments are saved correctly in files from other programs and in sheets with a header or footer picture.
      - Slicer buttons use the field's number format; formats such as `.0` keep the digits before the point.
    - **Quire (documents)**: Word parity round 4
      - Comments that end between table rows, cells or paragraphs keep their range when saved.
      - Documents with linked text boxes open again, and the text fills each box.
      - Text moved with Track Changes on is saved as a move, not as a deletion and an insertion.
      - Text that does not fit in a text box is cut at its inner margins; crop marks stay behind headers.
      - Fonts that are not installed fall back to a serif face when the document says they are one.
      - Captions carry a number field, so Word can build and update tables of figures from them.
    - **Lectern (presentations)**: PowerPoint parity round 4
      - WordArt arches, circles and buttons follow the angle set in the file and keep their text size.
      - Paragraph tab stops are read, laid out and saved; text after a bullet lines up with its wrapped lines on every outline level.
      - Diagrams saved without a drawing size their text by their layout definition.
      - Chart titles, axes and legends use the text size set for the whole chart, or Office's 18 pt and 10 pt.
      - Extruded shapes seen obliquely are lit as in PowerPoint 2010.
    - **Quire and Ledger**: Charts use the same text sizes; Quire charts measure text in points.
    - **R1–R3 Cross-Suite Parity & Save Fixes**
      - **Quire (documents)**: Word parity rounds 1–3 covering layout, pagination, and DOCX save fixes.
      - **Ledger (spreadsheets)**: Excel parity rounds 1–3 covering rendering, calculation, and XLSX save fixes.
      - **Lectern (presentations)**: PowerPoint parity rounds 1–3 covering custom slide layouts/placeholders, rendering, and PPTX save fixes.

<a id="release-v1-3-0"></a>

??? note "v1.3.0 · 2026-12-22 · 4 fixed · 1 maintenance"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.3.0)

    **Fixed**

    - **Quire (documents)**: Word craft-diff rendering and layout parity fixes.
    - **Ledger (spreadsheets)**: Excel craft-diff rendering and feature parity fixes and follow-up craft-diff leftovers.
    - **Lectern (presentations)**: PowerPoint craft-diff rendering and feature parity fixes, plus heavy, double, and compound underlines while editing text.
    - **Cross-platform CI**: Fixed tests failing on macOS and Windows in release CI.

    **Maintenance**

    - Updated `.gitignore`.

<a id="release-v1-2-0"></a>

??? note "v1.2.0 · 2026-12-20 · 1 added · 1 performance · 1 fixed · 1 docs"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.2.0)

    **Added**

    - **MVC Architecture & MCP Agent Surface**
      - Shared Model/Control foundation, document session, command bus, and MCP stdio/localhost agent surface.
      - Migrated Ledger, Quire, and Lectern commands to the Control layer.

    **Performance**

    - **Ledger (spreadsheets)**: Sped up formula recalculation and fixed crash on long running totals.

    **Fixed**

    - **Tests & CI**: Fixed flaky widget and timing checks on `main`.

    **Documentation**

    - Added MVC architecture design docs.

<a id="release-v1-1-0"></a>

??? note "v1.1.0 · 2026-12-17 · 1 added · 3 fixed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.1.0)

    **Added**

    - **MS Office 2010 UI & Toolbar Parity**: Resolved UI, toolbar actions, and key items parity gaps against MS Office 2010.

    **Fixed**

    - **MS Office 2010 Round-2 Rendering Parity**: Fixed round-2 rendering parity issues across Quire, Ledger, and Lectern.
    - **Toolbar Overflow Menu**: Showed overflow dropdown menu for hidden toolbar buttons.
    - **Status Bar Layout**: Kept status bar view switcher and zoom control anchored right.

<a id="release-v1-0-0"></a>

??? note "v1.0.0 · 2026-12-14 · 3 added · 1 performance · 5 fixed · 1 maintenance"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.0.0)

    First 1.0.0 release of ATBOffice, completing Phase 14 full-suite parity, localization, auto-update, and performance optimization across Quire, Ledger, and Lectern.

    **Added**

    - **Auto-Update**: Cross-platform GitHub Releases `latest.json` auto-update support.
    - **Localization (i18n)**
      - Follow-system language option as default.
      - Completed Spanish (`es`) and Russian (`ru`) locale catalogs, plus localized Qt standard buttons, action labels, and unwrapped UI strings.
    - **Format Painter and fonts**: Double-clicking Format Painter keeps it on until Esc or another click in Quire, Ledger and Lectern; the font boxes list the installed fonts.

    **Performance**

    - **Quire (writer)**: Incremental tail-splice pagination and cached resolved paragraph properties.

    **Fixed**

    - **Shell & UI**
      - Unified `Help -> About ATBOffice` dialog across all windows.
      - A failed open leaves no empty window and an already-open file is brought forward; autosave drafts are serialized off the UI thread and renamed into place; each shortcut has one meaning per editor and Ledger gets Excel's fill/insert/unhide keys; every swallowed exception is logged or explained; dropped files open in their own editor and the Open dialog lists every type; dialogs follow the theme, a theme change reaches every window, each editor has its own default save format, and open errors are translated; update checks run one at a time, a version can be skipped, and no release is not an error.
    - **Quire (documents)**
      - Mixed text-and-image layout and object interaction.
      - DOCX drawing fidelity and rich clipboard.
      - Formatting commands, toolbar state, and navigation.
    - **Ledger (spreadsheets)**
      - Data correctness, undo, and file round-trip.
      - Editing, navigation, sheets, and commands.
    - **Lectern (presentations)**
      - Data safety, view routing, and command correctness.
      - Slide, shape, and text editing parity.
    - **Cross-Suite Rendering Parity**
      - MS Office 2010 rendering parity across Quire, Ledger, and Lectern.

    **Documentation & Maintenance**

    - Added Phase 14 UI entry-point audit and GitHub Epic map and ignored `.claude` cache.

<a id="release-v0-9-0"></a>

??? note "v0.9.0 · 2026-12-09 · 7 changed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.9.0)

    **Changed**

    - feat(ui): add Apple Modern HIG theme, HiDPI icons, and anti-overflow layout refactor
    - Stage 0 crash fixes, data integrity & shared core hardening
    - Quire Stage 1 deep editing, wrap, tables, review & layout parity
    - Quire Stage 1 remainder — Table AutoFormat, endnotes, HTML paste, merge blocks
    - Ledger Stage 2 — formula integrity, editing, charts, objects, data tools, protection & undo
    - Stage 3: Lectern (PowerPoint) Industrial-Grade Parity
    - Stage 4 DrawingML/EMF fidelity, global settings wiring & UI honesty

<a id="release-v0-8-0"></a>

??? note "v0.8.0 · 2026-12-06 · 2 added · 1 fixed · 1 docs · 1 maintenance"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.8.0)

    **Added**

    - **Theme & UI Settings**
      - Unified Luna and Suite theme dialogs into a single settings dialog.
      - Decoupled theme color palette from UI layout style.
    - **QA & Visual Diff Tooling**
      - Added DOCX/XLSX/PPTX editing action QA suites and fixed discovered feature and round-trip gaps.
      - Added `big_files` visual diff runner and English UI screenshot capture script with preview images.

    **Fixed**

    - **Rendering & Parity**
      - Unified unhinted paint metrics and Helvetica fallback on Windows in Quire.
      - Aligned PPTX/DOCX/XLSX rendering parity.
      - Polished English UI rendering for screenshots and hardened capture isolation.

    **Documentation**

    - Split README into English default and Simplified Chinese, added bilingual English/Chinese `CONTRIBUTING` and `LICENSE-COMMERCIAL`, and moved secondary bilingual docs into `docs/` with updated relative links.

    **Maintenance**

    - Replaced removed legacy docs with generated fixtures and synced `expectations.json`, updated `pageSetup` menu visibility test, and ignored invalid doc fixtures.

<a id="release-v0-7-0"></a>

??? note "v0.7.0 · 2026-12-02 · 4 changed"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.7.0)

    **Changed**

    - Quire caret, screen DPI & line visual geometry unification
    - Quire header/footer, style inheritance & paragraph decoration parity
    - Quire table rendering fidelity & multi-section pagination parity
    - Quire advanced OOXML layout & visual polish parity

<a id="release-v0-6-0"></a>

??? note "v0.6.0 · 2026-11-30 · Maintenance & incremental improvements"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0)

    Maintenance and incremental improvements. [View full commit diff on GitHub](https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0).

<a id="release-v0-5-0"></a>

??? note "v0.5.0 · 2026-11-29 · Maintenance & incremental improvements"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.5.0)

    Maintenance and incremental improvements. [View full commit diff on GitHub](https://github.com/aitobox/ATBOffice/compare/v0.4.0...v0.5.0).

<a id="release-v0-4-0"></a>

??? note "v0.4.0 · 2026-11-29 · Maintenance & incremental improvements"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.4.0)

    Maintenance and incremental improvements. [View full commit diff on GitHub](https://github.com/aitobox/ATBOffice/compare/v0.3.0...v0.4.0).

<a id="release-v0-3-0"></a>

??? note "v0.3.0 · 2026-11-28 · Maintenance & incremental improvements"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.3.0)

    Maintenance and incremental improvements. [View full commit diff on GitHub](https://github.com/aitobox/ATBOffice/compare/v0.2.0...v0.3.0).

<a id="release-v0-2-0"></a>

??? note "v0.2.0 · 2026-11-26 · Initial public release"

    [View this release on GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0)

    First public release of ATBOffice — establishing the cross-platform Python 3.12 / PySide6 desktop office suite across **Quire**, **Ledger**, and **Lectern**.

    **Highlights**

    - **Suite Foundation**: Cross-platform PySide6 scaffold supporting Windows, macOS, and Linux, with unified ActionRegistry, native macOS menu bar dispatch, Office 2003 Luna palette, and Start Center previews.
    - **Lossless OOXML & Encryption**: Incremental lossless OPC packaging engine with strict XML schema ordering (`lxml`), ECMA-376 Agile & Standard AES encryption/decryption (`msoffcrypto-tool`), and hardened atomic saves.
    - **Ledger (spreadsheets)**: Formula lexer, Pratt-precedence AST parser, DAG topological recalculation with cycle detection and iterative calculation, core worksheet function library, dynamic arrays, structured references, virtualized grid viewport, outline, split panes, and legacy `.xls` support.
    - **Quire (word processor)**: Document layout and pagination engine, view modes, Track Changes, floating object editing, header/footer rendering, and wired formatting dialogs.
    - **Lectern (presentations)**: Slide editor, scene lifecycle hardening, live previews, rehearsal timing, and 3D Chart / SmartArt visual fidelity.
    - **Shared Productivity Features**: Bounded per-document undo/redo history with dropdown lists, unified Print Preview (`QPrinter`), shared Clipart/WordArt insertion, and multi-item clipboard with image paste.

    For the full commit and PR history of this initial release, see the [GitHub release page for v0.2.0](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0).

---

Looking for installers or full commit history? Visit [GitHub Releases](https://github.com/aitobox/ATBOffice/releases), or see [Download & Install](download.md) for platform-specific update instructions.
