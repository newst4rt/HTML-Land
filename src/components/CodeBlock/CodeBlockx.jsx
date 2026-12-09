
import { useEffect, useRef } from 'react'
import { checkSelfClosingTag, checkInnerHtml, checkTagPrefix, extractNameFromTag, checkNestedTag } from '/src/components/CodeBlock/Helper.jsx'

function CodeBlockGenerator() {

}


function BuildHtmlTag({tag, prefix}) {
    return(
        <>
            <span className="cb-opentag"> 
                &lt;
            </span>
            <span className="cb-tag">
                {tag}
            </span>
            { prefix && (
            <>
                <span className="cb-space">
                    &#32;
                </span>    
                <span className="cb-prefix"> 
                    {prefix}
                </span>
            </>   
            )}

        </>
    )

}

function InsertStringAttribute({id, value}) {
    return (
        <>
            <span className="cb-space">
                &#32;
            </span>
            <span className="cb-attribute">
                {id}
            </span>
            <span className="cb-equalsign">
                =
            </span>
            <span className="cb-string">
                "{value}"
            </span>  
        </>
    )
}

function InsertBoolAttributes({bool}) {
    return (
        <>
            <span className="cb-space">
                &#32;
            </span>
            <span className="cb-bool">
                {bool}
            </span>  
        </>
    )
}



export default function CodeBlock({code, strAtt, boolAtt, initRow}) {

    const allStringAttributes = useRef(false)
    const allBoolAttributes = useRef(false)


    /* code = <dd></dd> 
      * strAtt = 
      * [
            {
                inputSection: "id",
                inputValue: "sdadg",
            },
            {
                inputSection: "class",
                inputValue: "sada",
            },
            {
                inputSection: "name",
                inputValue: "lnk",
            },
        ]
    */
     
    /* count the tags 
     * const code = '<hgroup id="sadas"><h1>Title</h1><p>Subtitle</p></hgroup>'
     * code.match(new RegExp('(?<=<).*?(?=>)', 'gm'))
     * => [ 'hgroup id="sadas"', 'h1', '/h1', 'p', '/p', '/hgroup' ]
    */

    /* https://gist.github.com/silicakes/e110b807fea019ba9291 */
    const re = /(<.*?>)/g;
    const arrayData = code.split(re)
    let _selfClosingTag
    let _tag
    let _prefix
    let _innerHTML
    for ( x of arrayData ) {
        if (x === "") continue
        if (x.includes("<.*>")) {
            /* HTML TAG */
            _tag = getNamefromTag(x)
            _prefix = checkTagPrefix(_tag, x)
        } else {
            /* INNER HTML */
            _innerHtml = x
        }

    }


    const tags = code.match(new RegExp('<.*?>', 'gm'))


    /* Get Tag */
    const regexTag = new RegExp('(?<=<)\\w*', '')
    const tagResult = code.match(regexTag)
    const selfClosingTag = checkSelfClosingTag(code)
    const selfTagpreifx = checkTagPrefix(tagResult, code)
    console.log(selfTagpreifx)
    console.log(code)

    let selfInnerHtml = false
    console.log(selfClosingTag)
    if (!selfClosingTag) {
        selfInnerHtml = checkInnerHtml(code)
        if (!selfInnerHtml) {
            /* maybe nested tag */
            selfInnerHtml = checkNestedTag(tagResult, code)

        }
    }


    console.log(selfInnerHtml)
    useEffect(() => {
        /* Get all Attributes */
        allStringAttributes.current = strAtt.map((x) => (
            <InsertStringAttribute id={x.inputSection} value={x.inputValue}/>
        ))

        allBoolAttributes.current = boolAtt.map((x) => (
            <InsertBoolAttributes bool={x} />
        ))

    }, [strAtt, boolAtt])



    return (
        <pre className="flex-grow overflow-y-auto m-auto bg-[var(--window-bg)] py-2 px-3 rounded-lg select-text">
            <code>
                <span className="cb-opentag"> 
                    &lt;
                </span>
                <span className="cb-tag">
                    {tagResult[0]}
                </span>
                { selfTagpreifx && (
                <>
                    <span className="cb-space">
                        &#32;
                    </span>    
                    <span className="cb-prefix"> 
                        {selfTagpreifx}
                    </span>
                </>   
                )}
                {/* Pressing the arrow   */}
                { initRow == true && (
                    <>
                        {allStringAttributes.current}
                        {allBoolAttributes.current}
                    </>
                    )
                }

                { selfClosingTag == true ? (
                    <>
                        <span className="cb-backslash"> 
                            /
                        </span>      
                    </>
                    ) : selfInnerHtml && (
                        <>
                            <span className="cb-closetag"> 
                                &gt;
                            </span>   
                            <span className="cb-innerHtml"> 
                                {selfInnerHtml}
                            </span>
                        </>
                    )
                }
                { selfClosingTag == false && (
                    <>
                        <span className="cb-opentag"> 
                            &lt;
                        </span>
                        <span className="cb-backslash"> 
                            /
                        </span>
                        <span className="cb-tag">
                            {tagResult[0]}
                        </span>
                    </> 
                    )
                }
                <span className="cb-closetag"> 
                    &gt;
                </span>
            </code>
        </pre>

    )
}