
import '/src/styles/codeblock.css'
import { openTag, closeTag, insertTag, insertStringAttribute, insertBoolAttributes, insertInnerHtml, splitTag } from './Helper'
import { cloneElement } from 'react'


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





export default function CodeBlock({id, displayCode}) {

    const re = /(<.*?>)/g;
    const arrayData = displayCode.split(re)

    /* flatMap 
      * when returning an array, add elements to parent array. 
      *  ~ no nested arrays in the parent array. ~
    */


    const _result = arrayData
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
    /* map trough array and add in each one a key */
    const result = _result.map((x, index) => (
        cloneElement(x, {key: `cb-${index}-${id}`})
    ))

    return (
        <div className="flex-grow overflow-y-auto m-auto bg-[var(--window-bg)] py-2 px-3 rounded-lg select-text <sm:ml-[20px]">
            <code>
            {result}
            </code>
        </div>
    )

}