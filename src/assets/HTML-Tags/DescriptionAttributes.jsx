export const htmlAttributeDescription = [
  {
    id: 1,
    attribute: "id",
    description: "Specifies a unique id for an HTML element. The id must be unique within the document and is used to target the element with CSS, JavaScript, and fragment links."
  },
  {
    id: 2,
    attribute: "class",
    description: "Specifies one or more space-separated class names for an element. Classes are used to point to a class in a style sheet and can be used by JavaScript to select and manipulate elements."
  },
  {
    id: 3,
    attribute: "name",
    description: "Specifies a name for the element. Depending on the element it is used as the key of submitted form data, as the name of a metadata entry, as a browsing context name, or as a reference target such as for image maps."
  },
  {
    id: 4,
    attribute: "value",
    description: "Specifies the value of the element. Depending on the element it is the value that is submitted with a form, the current value of a gauge or progress bar, the machine-readable value of a data element, or the ordinal number of a list item."
  },
  {
    id: 5,
    attribute: "disabled",
    description: "A boolean attribute that disables the element. A disabled element is unusable, not focusable, and its value is not submitted with the form. Only has an effect on form-related elements such as button, fieldset, select, option, optgroup, textarea, and link."
  },
  {
    id: 6,
    attribute: "lang",
    description: "Specifies the language of the element's content as a language tag, for example en or de. Used by browsers, search engines, and screen readers."
  },
  {
    id: 7,
    attribute: "xmlns",
    description: "Specifies the XML namespace of the document or element, for example http://www.w3.org/2000/svg for SVG or http://www.w3.org/1998/Math/MathML for MathML."
  },
  {
    id: 8,
    attribute: "href",
    description: "Specifies the URL that the element links to or loads a resource from. For base it is the base URL for all relative URLs in the document."
  },
  {
    id: 9,
    attribute: "target",
    description: "Specifies where to open the linked document or display the response, such as _self, _blank, _parent, or _top, or the name of a browsing context."
  },
  {
    id: 10,
    attribute: "rel",
    description: "Specifies the relationship between the current document and the linked resource, such as stylesheet, icon, preload, noopener, or nofollow."
  },
  {
    id: 11,
    attribute: "type",
    description: "Specifies the type of the element or resource. Depending on the element this is a MIME type (script, link, source, embed, object, style), a button type (button, submit, reset), or the numbering type of an ordered list (1, a, A, i, I)."
  },
  {
    id: 12,
    attribute: "media",
    description: "Specifies a media query that the resource is intended for, for example (min-width: 600px). The resource is only applied or loaded if the query matches."
  },
  {
    id: 13,
    attribute: "as",
    description: "Specifies the type of content that is loaded by a link element with rel=\"preload\" or rel=\"prefetch\", such as script, style, font, image, or fetch."
  },
  {
    id: 14,
    attribute: "crossorigin",
    description: "Specifies how the element handles cross-origin requests. Accepts anonymous (no credentials) or use-credentials (cookies and credentials are sent)."
  },
  {
    id: 15,
    attribute: "hreflang",
    description: "Specifies the language of the linked resource as a language tag, for example en or de."
  },
  {
    id: 16,
    attribute: "integrity",
    description: "Contains a cryptographic hash of the resource (Subresource Integrity). The browser checks that the fetched file matches this hash and refuses to use it if it does not."
  },
  {
    id: 17,
    attribute: "referrerpolicy",
    description: "Specifies which referrer information is sent when fetching the resource or following the link, such as no-referrer, origin, or strict-origin-when-cross-origin."
  },
  {
    id: 18,
    attribute: "sizes",
    description: "Specifies the intended display size of an image or icon. For img and source it is a list of media conditions with slot widths that helps the browser pick from srcset; for link it lists icon dimensions such as 32x32."
  },
  {
    id: 19,
    attribute: "content",
    description: "Specifies the value of the metadata entry defined by the name, http-equiv, or charset attribute of a meta element."
  },
  {
    id: 20,
    attribute: "charset",
    description: "Specifies the character encoding of the document. The only valid value is utf-8."
  },
  {
    id: 21,
    attribute: "http-equiv",
    description: "Specifies a pragma directive that acts like an HTTP header for a meta element, such as content-type, refresh, or content-security-policy."
  },
  {
    id: 22,
    attribute: "nonce",
    description: "Specifies a cryptographic one-time token that is used by a Content Security Policy to allow an inline script or style element."
  },
  {
    id: 23,
    attribute: "cite",
    description: "Specifies the URL of a document or message that explains the quotation or the reason for an edit. Applies to blockquote, q, del, and ins."
  },
  {
    id: 24,
    attribute: "start",
    description: "Specifies the number at which an ordered list starts counting. The value is always an integer, even if the list uses letters or Roman numerals."
  },
  {
    id: 25,
    attribute: "reversed",
    description: "A boolean attribute that specifies that the items of an ordered list are numbered in descending order."
  },
  {
    id: 26,
    attribute: "download",
    description: "Specifies that the linked resource is downloaded instead of opened. An optional value suggests a file name for the downloaded file."
  },
  {
    id: 27,
    attribute: "ping",
    description: "Specifies a space-separated list of URLs that receive a POST request when the link is followed. Used for tracking link clicks."
  },
  {
    id: 28,
    attribute: "dir",
    description: "Specifies the text direction of the element's content: ltr (left to right), rtl (right to left), or auto (determined by the content)."
  },
  {
    id: 29,
    attribute: "datetime",
    description: "Specifies a machine-readable date and time in a valid format such as 2026-11-07 or 2026-11-07T14:30. For del and ins it marks when the change was made."
  },
  {
    id: 30,
    attribute: "alt",
    description: "Specifies alternative text that is shown if the image or area cannot be displayed and is read by screen readers."
  },
  {
    id: 31,
    attribute: "coords",
    description: "Specifies the coordinates of the clickable region of an area element. The meaning of the numbers depends on the shape attribute."
  },
  {
    id: 32,
    attribute: "shape",
    description: "Specifies the shape of the clickable region of an area element: rect, circle, poly, or default."
  },
  {
    id: 33,
    attribute: "src",
    description: "Specifies the URL of the resource to embed or load, such as an image, audio, video, script, frame, or track file."
  },
  {
    id: 34,
    attribute: "preload",
    description: "Hints to the browser how much of an audio or video file should be loaded in advance: none, metadata, or auto."
  },
  {
    id: 35,
    attribute: "controls",
    description: "A boolean attribute that makes the browser display its default playback controls for the audio or video element."
  },
  {
    id: 36,
    attribute: "autoplay",
    description: "A boolean attribute that starts playing the audio or video automatically as soon as possible. Browsers may block autoplay unless the media is muted."
  },
  {
    id: 37,
    attribute: "loop",
    description: "A boolean attribute that makes the audio or video start over again every time it ends. For a marquee it is the number of times the content scrolls."
  },
  {
    id: 38,
    attribute: "muted",
    description: "A boolean attribute that mutes the audio of the audio or video element by default."
  },
  {
    id: 39,
    attribute: "srcset",
    description: "Specifies a comma-separated list of image URLs with width (w) or pixel density (x) descriptors, from which the browser selects the most suitable image."
  },
  {
    id: 40,
    attribute: "width",
    description: "Specifies the width of the element in pixels, without a unit. Applies to elements such as img, video, canvas, iframe, embed, object, svg, and source."
  },
  {
    id: 41,
    attribute: "height",
    description: "Specifies the height of the element in pixels, without a unit. Applies to elements such as img, video, canvas, iframe, embed, object, svg, and source."
  },
  {
    id: 42,
    attribute: "loading",
    description: "Specifies when the browser loads the image or frame: eager (immediately) or lazy (deferred until it is near the viewport)."
  },
  {
    id: 43,
    attribute: "decoding",
    description: "Provides a hint to the browser how an image should be decoded: sync, async, or auto."
  },
  {
    id: 44,
    attribute: "usemap",
    description: "Specifies the name of an image map (prefixed with #) that is applied to the image or object. It refers to the name attribute of a map element."
  },
  {
    id: 45,
    attribute: "ismap",
    description: "A boolean attribute that specifies that the image is a server-side image map. The coordinates of a click are sent to the server."
  },
  {
    id: 46,
    attribute: "kind",
    description: "Specifies the kind of text track: subtitles, captions, descriptions, chapters, or metadata."
  },
  {
    id: 47,
    attribute: "srclang",
    description: "Specifies the language of the text track data as a language tag. Required if kind is subtitles."
  },
  {
    id: 48,
    attribute: "label",
    description: "Specifies a user-readable title for the element. Used for text tracks, option groups, and options."
  },
  {
    id: 49,
    attribute: "default",
    description: "A boolean attribute that specifies that the text track is enabled by default, unless the user's preferences indicate otherwise."
  },
  {
    id: 50,
    attribute: "poster",
    description: "Specifies the URL of an image that is shown while the video is loading or until the user starts playback."
  },
  {
    id: 51,
    attribute: "playsinline",
    description: "A boolean attribute that specifies that the video is played inline within the page instead of automatically opening in fullscreen (relevant on mobile devices)."
  },
  {
    id: 52,
    attribute: "srcdoc",
    description: "Specifies the HTML content of the page that is shown in the iframe. Overrides the src attribute."
  },
  {
    id: 53,
    attribute: "allow",
    description: "Specifies a permissions policy for the iframe, for example which features such as camera, microphone, geolocation, or fullscreen the embedded page may use."
  },
  {
    id: 54,
    attribute: "sandbox",
    description: "Enables extra restrictions for the content of the iframe. Space-separated tokens such as allow-scripts or allow-forms selectively lift individual restrictions."
  },
  {
    id: 55,
    attribute: "allowfullscreen",
    description: "A boolean attribute that allows the content of the iframe to be displayed in fullscreen mode."
  },
  {
    id: 56,
    attribute: "data",
    description: "Specifies the URL of the resource that is embedded by the object element."
  },
  {
    id: 57,
    attribute: "form",
    description: "Associates the element with a form by the form's id, even if the element is not placed inside that form element."
  },
  {
    id: 58,
    attribute: "viewBox",
    description: "Defines the position and dimension of the SVG viewport in user space as four numbers: min-x, min-y, width, and height."
  },
  {
    id: 59,
    attribute: "fill",
    description: "Defines the color that is used to paint the inside of an SVG shape or text."
  },
  {
    id: 60,
    attribute: "stroke",
    description: "Defines the color that is used to paint the outline of an SVG shape or text."
  },
  {
    id: 61,
    attribute: "display",
    description: "Specifies how a math element is displayed: block (on its own line, centered) or inline (within the flow of text)."
  },
  {
    id: 62,
    attribute: "async",
    description: "A boolean attribute that loads the script in parallel with the HTML parsing and executes it as soon as it is available."
  },
  {
    id: 63,
    attribute: "defer",
    description: "A boolean attribute that loads the script in parallel with the HTML parsing and executes it after the document has been parsed."
  },
  {
    id: 64,
    attribute: "nomodule",
    description: "A boolean attribute that prevents the script from being executed in browsers that support ES modules. Used to provide fallbacks for old browsers."
  },
  {
    id: 65,
    attribute: "span",
    description: "Specifies the number of columns that the col or colgroup element spans. The default value is 1."
  },
  {
    id: 66,
    attribute: "colspan",
    description: "Specifies the number of columns that a table cell spans. The default value is 1."
  },
  {
    id: 67,
    attribute: "rowspan",
    description: "Specifies the number of rows that a table cell spans. The default value is 1."
  },
  {
    id: 68,
    attribute: "headers",
    description: "Specifies a space-separated list of the ids of the th elements that apply to this table cell."
  },
  {
    id: 69,
    attribute: "scope",
    description: "Specifies which cells a table header cell applies to: row, col, rowgroup, or colgroup."
  },
  {
    id: 70,
    attribute: "abbr",
    description: "Specifies a short description or abbreviation of the content of a table header cell."
  },
  {
    id: 71,
    attribute: "formaction",
    description: "Specifies the URL that processes the form data on submission. Overrides the action attribute of the form."
  },
  {
    id: 72,
    attribute: "formenctype",
    description: "Specifies how form data is encoded when it is submitted, for example application/x-www-form-urlencoded or multipart/form-data. Overrides the enctype attribute of the form."
  },
  {
    id: 73,
    attribute: "formmethod",
    description: "Specifies the HTTP method (get or post) used when submitting the form data. Overrides the method attribute of the form."
  },
  {
    id: 74,
    attribute: "formtarget",
    description: "Specifies where to display the response after submitting the form, such as _self, _blank, _parent, or _top. Overrides the target attribute of the form."
  },
  {
    id: 75,
    attribute: "popovertarget",
    description: "Specifies the id of a popover element that the button controls, for example to show, hide, or toggle it."
  },
  {
    id: 76,
    attribute: "formnovalidate",
    description: "A boolean attribute that specifies that the form data should not be validated on submission. Overrides the novalidate attribute of the form."
  },
  {
    id: 77,
    attribute: "action",
    description: "Specifies the URL that processes the form data when the form is submitted."
  },
  {
    id: 78,
    attribute: "method",
    description: "Specifies the HTTP method that is used when submitting the form data: get, post, or dialog."
  },
  {
    id: 79,
    attribute: "enctype",
    description: "Specifies how form data is encoded when it is submitted with the post method, for example application/x-www-form-urlencoded, multipart/form-data, or text/plain."
  },
  {
    id: 80,
    attribute: "autocomplete",
    description: "Specifies whether the browser may automatically fill in the field or fields based on earlier user input. Accepts values such as on, off, or specific tokens like email or username."
  },
  {
    id: 81,
    attribute: "accept-charset",
    description: "Specifies the character encodings that are used for the form submission, as a space-separated list. The default is the encoding of the document."
  },
  {
    id: 82,
    attribute: "novalidate",
    description: "A boolean attribute that specifies that the form data should not be validated when it is submitted."
  },
  {
    id: 83,
    attribute: "for",
    description: "Specifies which element the label or output element belongs to. For a label it is the id of the form control, for an output it is a space-separated list of the ids of the elements that contribute to the result."
  },
  {
    id: 84,
    attribute: "min",
    description: "Specifies the minimum value of the range. Used by the meter element."
  },
  {
    id: 85,
    attribute: "max",
    description: "Specifies the maximum value of the range. Used by the meter and progress elements."
  },
  {
    id: 86,
    attribute: "low",
    description: "Specifies the upper boundary of the low range of a meter. Values below it are considered low."
  },
  {
    id: 87,
    attribute: "high",
    description: "Specifies the lower boundary of the high range of a meter. Values above it are considered high."
  },
  {
    id: 88,
    attribute: "optimum",
    description: "Specifies the optimal value of a meter. It indicates which part of the range is considered good."
  },
  {
    id: 89,
    attribute: "selected",
    description: "A boolean attribute that specifies that the option is pre-selected when the page loads."
  },
  {
    id: 90,
    attribute: "size",
    description: "Specifies the number of visible options in a select list. Values greater than 1 display the list as a scrollable box. For the deprecated font element it is the font size."
  },
  {
    id: 91,
    attribute: "multiple",
    description: "A boolean attribute that allows the user to select more than one option in a select element."
  },
  {
    id: 92,
    attribute: "required",
    description: "A boolean attribute that specifies that the field must be filled out or an option must be selected before the form can be submitted."
  },
  {
    id: 93,
    attribute: "placeholder",
    description: "Specifies a short hint that describes the expected value of the field. The hint is displayed in the field before the user enters a value."
  },
  {
    id: 94,
    attribute: "rows",
    description: "Specifies the visible number of text lines of a textarea."
  },
  {
    id: 95,
    attribute: "cols",
    description: "Specifies the visible width of a textarea in average character widths. For the deprecated frameset element it is the list of column widths."
  },
  {
    id: 96,
    attribute: "minlength",
    description: "Specifies the minimum number of characters required in the field."
  },
  {
    id: 97,
    attribute: "maxlength",
    description: "Specifies the maximum number of characters allowed in the field."
  },
  {
    id: 98,
    attribute: "wrap",
    description: "Specifies how the text in a textarea is wrapped when the form is submitted: soft (no line breaks are inserted) or hard (line breaks are inserted)."
  },
  {
    id: 99,
    attribute: "dirname",
    description: "Specifies that the text direction (ltr or rtl) of the field is submitted along with the form data, using the given value as the field name."
  },
  {
    id: 100,
    attribute: "readonly",
    description: "A boolean attribute that specifies that the field is read-only. The value cannot be changed by the user, but the field remains focusable and is submitted with the form."
  },
  {
    id: 101,
    attribute: "open",
    description: "A boolean attribute that specifies that the details or dialog element is open and its content is visible to the user."
  },
  {
    id: 102,
    attribute: "shadowrootmode",
    description: "Specifies that the template creates a declarative shadow root for its parent element. Accepts open or closed."
  },
  {
    id: 103,
    attribute: "shadowrootdelegatesfocus",
    description: "A boolean attribute that specifies that the declarative shadow root delegates focus to its first focusable element."
  },
  {
    id: 104,
    attribute: "shadowrootclonable",
    description: "A boolean attribute that specifies that the declarative shadow root is copied when the host element is cloned."
  },
  {
    id: 105,
    attribute: "color",
    description: "Specifies the text color of the deprecated font element as a color name or hex value. Use the CSS color property instead."
  },
  {
    id: 106,
    attribute: "face",
    description: "Specifies the font family of the deprecated font element as a comma-separated list of names. Use the CSS font-family property instead."
  },
  {
    id: 107,
    attribute: "behavior",
    description: "Specifies how the content of the deprecated marquee element moves: scroll, slide, or alternate."
  },
  {
    id: 108,
    attribute: "direction",
    description: "Specifies the direction in which the content of the deprecated marquee element moves: left, right, up, or down."
  },
  {
    id: 109,
    attribute: "scrollamount",
    description: "Specifies how many pixels the content of the deprecated marquee element moves per step."
  },
  {
    id: 110,
    attribute: "scrolldelay",
    description: "Specifies the delay in milliseconds between each step of the deprecated marquee element."
  },
  {
    id: 111,
    attribute: "scrolling",
    description: "Specifies whether scrollbars are shown in the deprecated frame element: yes, no, or auto."
  },
  {
    id: 112,
    attribute: "noresize",
    description: "A boolean attribute that prevents the user from resizing the deprecated frame element."
  }
];