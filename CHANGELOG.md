# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.3] 2026.12.09 

### Added
  - Syntax Highlighter @newst4rt
    - Added: /src/components/CodeBlock/CodeBlock.jsx
    - Added: /src/components/CodeBlock/Helper.jsx
    - Added: /src/styles/codeblock.css
    - Features: `Higlight HTML Code`

### Changed
  - Changed name in `package.json` 

### Fixed
  - Fixed keyframe animation from `intro`

### Removed
  - Removed highlightjs


## [0.2.2] 2026.12.08 ~ PRE-ALPHA

### Added
  - Added `/src/styles` directory
    - Added `main.css`
    - Added `windi.css`

### Fixed
  - Fixed plenty bugs

### Changed
  - Changed most of CSS to WINDI CSS 
  - Changed `README.md`
    - New logo
    - Paraphrasing...

### Removed

  - `MosaicWindow` and `motion` from `THIRD-PARTY-NOTICES.md`
  -  Removed CSS files
    - `/src/pages/Main.css` `/src/pages/Header.css` `/src/components/SpawnRow.css` 
  -  Removed pictures from `src/assets/`

## [0.2.1] 2026.12.07

### Added
  - Added closing tag in navbar
    - link closing tag with resize bar
    - added behavior during resize.   
  - Added function
    - `changeWindowSizebyNavArrow` in `/src/components/WindowManager.jsx`



## [0.2] 2026.12.06

### Added
  - Window Manager @newst4rt
    - Added `src/components/WindowManager.jsx`
    - Added `src/components/WindowManager/SpawnWindow.jsx`
    - Features: `Tab Bar`
      - Included: `Tab Closer`, `Tab Opener`, `Tab Switcher`, `Can't Close Tab`, `scroll arrows when bar is full`
    - Features: `Window Resizer`
      - Included: `Display arrows in bar after resize`, `rollback to initial state when browser has changed its size`, 
      <!-- using pixel instead of percentage due to weird behavior of Monaco Editor --> 
  - Added Windi CSS
    - in `vite.config.js` and `main.jsx` 
  - Added Custom Hook `/src/Hooks/useWindowResizer.jsx`
    <!-- first custom hook  -->

### Changed
  - ***Code has been Refactored***
  - **Style has been changed**
    - Included: `Home`, `Background`, `Navbar`
    <!-- Due to switching to windi, style has also been changed slightly from the past version --> 
  - Changed Home Screen `/src/pages/Main.jsx`
  - Changed `/src/components/PlayBrowser/PlayBrowser.jsx`
  - Changed `/src/components/SpawnRow.css`
  - Changed `/src/components/SpawnRow/SpawnRow.jsx`

### Removed
  - Removed many CSS
  - Removed **MosaicWindow** , *motion*
  - Removed `/src/components/BackGround/FallBeamBackground.jsx`
  - Removed `/src/components/MosaicComponent.css`
  - Removed `/src/components/MosaicComponent.jsx`
  - Removed `/src/components/MosaicWindow/MosaicSubComponent.jsx`
  - Removed `/src/components/Codeblock.css`

## [0.1.4] 2026.11.30

### Added
  - Added `/src/components/PlayBrowser/PlayBrowser.jsx`.
  - Added `/src/components/PlayBrowser/DefaultValue.js`. 
  - Added content policy for `HTML-Land`.
  - Added content policy in `PlayBrowser`.
  - Added iframe in `PlayBrowser`.
   
### Changed
  - Updated CSS in `/src/components/MosaicComponent.css`

### Removed
  - Removed dangerousinnerHtmlStyle in `PlayBrowser`.

## [0.1.3] 2026.11.29

### Fixed
  - Fixed store session in localStorage
  - Fixed key props 
  - Fixed wrong attribute names in SVG tags 

### Changed
  - Refcatored Code

### Added
  - Added field id to DescriptionAttributes.jsx
  - Added useState to toggle navbar.

### Removed
  - Removed useless parameters in function statements.
  - Removed useless code
  - Removed querySelector statements in Header.jsx

<!-- c5835aea7356eb8d11182bf5453020c6cce94dab -->
<!-- 0d2f44bbe3e86779191fc5a992eaed3fbc9cf88f -->

## [0.1.2] 2026.11.27

### 

### Fixed
 - Fixed after unmounting page store session in local storage.
   <!-- f3be8c07c41c33b9aa92dc6a0cbf7f326bbfa101 -->
 - Fixed preventing to change tab name in `main-tab-bar`
 - Fixed showing arrows to scroll between tabs. 

### Changed
 - Changed CSS Style
   <!-- f3be8c07c41c33b9aa92dc6a0cbf7f326bbfa101 -->
 - Refactored code by showing arrows for scrolling in tabs.
   <!-- 01a12696718043bcacaf2e21ce0185876d30b38a -->
 - Changed license from CC BY-NC-SA 4.0 to MIT
 - Changed README.md 

## [0.1.1] 2026.11.26

### Added

 - Added button in navbar to toggle Playbrowser 
   <!-- 3f94c7ced768627f21a3a8e3b432716889305337 -->
 - Added Tooltip to Playbrowser button in navbar
   <!-- b57df444a13f5ed2940265818b6a196fdcaf30ff --> 
### Fixed

 - Fixed layout for mobile devices
   <!-- 1485ee4c0accfaae5b895369fafbc9b1e8b5dee5 -->

### Changed

 - Toggle Playbrowser If window width is under 850px.  
   <!-- 1485ee4c0accfaae5b895369fafbc9b1e8b5dee5 -->

### Removed

 - Removed obsolet console.log lines
   <!-- 3f94c7ced768627f21a3a8e3b432716889305337 -->

## [0.1] 2026.11.25

### Added
 - Added CHANGELOG.md
 - Added THIRD-PARTY-NOTICES.md
 - Added README.md
 - Added LICENSE.md
 - Added CONTRIBUTING.md
 - **Added HTML-Land**
    
