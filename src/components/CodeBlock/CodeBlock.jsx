
import '/src/styles/codeblock.css'
import { openTag, closeTag, insertTag, insertStringAttribute, insertBoolAttributes, insertInnerHtml, splitTag } from './Helper'


function buildTag(value) {

    const _result = []

    _result.push(openTag())
    _result.push(insertTag(value[0]))
    _result.push(...value?.slice(1).map((x) => {
        if (x.includes("=")) {
            /* String Attribute */
            return insertStringAttribute(x.split("="))
        } else {
            /* Bool Attribute */
            return insertBoolAttributes(x)
        }
    }))

    _result.push(closeTag())

    return (_result)



}





export default function CodeBlock({displayCode}) {

    const re = /(<.*?>)/g;
    const arrayData = displayCode.split(re)

    /* flatMap 
      * when returning an array, add elements to parent array. 
      *  ~ no nested arrays in the parent array. ~
    */

    console.log(displayCode)

    const result = arrayData
    .filter(x => x.trim())
    .flatMap((x) => {
        if (/<.*>/.test(x)) {
            /* Tag */
            return buildTag(splitTag(x))
        } else {
            /* Inner HTML */
            return insertInnerHtml(x)
        }
    })

    return (

        <pre className="flex-grow overflow-y-auto m-auto bg-[var(--window-bg)] py-2 px-3 rounded-lg select-text">
            <code>
            {result}
            </code>
        </pre>

    )

}