import { defaultCSSGlobal, defaultHeaderMeta } from '/src/components/PlayBrowser/DefaultValues'


export default function PlayBrowser({htmlValue, cssValue}) {

    function Injector(cssValue, htmlValue) {

        const InjectStyleMeta = "<head>" + defaultHeaderMeta + "<style>" + defaultCSSGlobal + cssValue + "</style>" + "</head>"

        /* Inject CSS */
        if (htmlValue?.includes("<head>") && htmlValue?.includes("</head>")) {
            /* Inject CSS in Head section */
            const indexStartHeader = htmlValue.indexOf("<head>")
            const indexEndHeader = htmlValue.indexOf("</head>")

            return htmlValue.slice(0, indexStartHeader) + "\n" + InjectStyleMeta + htmlValue.slice(indexEndHeader)
        } else {
            return InjectStyleMeta + htmlValue
        }
    }

    const frameData = htmlValue != null && htmlValue !== "" ? Injector(cssValue, htmlValue) : Injector(cssValue, "")
        
    return(
        <div className="browser-container">
            <iframe title="PlayBrowser" sandbox style={{width: "100%", height: "100%", border: "0px", display: "block"}} srcDoc={frameData || ''} />
        </div>
    )
}

/*Documentation:

    An empty iframe initially contains the following document:

    #document
    <html>
        <head></head>
        <body></body>
    </html>

    The interesting part is that even if we define two <head></head>
    sections in srcDoc, they are merged into a single head element
    inside the iframe. The same happens with the body elements.

    The sandbox attribute in an iframe enables extra restrictions.
    -> https://www.w3schools.com/tags/att_iframe_sandbox.asp

*/