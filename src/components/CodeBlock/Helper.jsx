/* Build JSX  */

export function openTag() {
    return (
        <span className="cb-opentag"> 
            &lt;
        </span>
    )
}

export function closeTag() {
    return (
        <span className="cb-closetag"> 
            &gt;
        </span>
    )
}

export function insertTag(value) {
    return (
        <span className="cb-tag">
            {value}
        </span>
    )
}

export function insertStringAttribute(value) {
    return (
        <>
            <span className="cb-space">
                &#32;
            </span>  
            <span className="cb-attributestr">
                {value[0]}
            </span>
            <span className="cb-equalsign">
                =
            </span>
            <span className="cb-quotationmark">
                "
            </span>
            <span className="cb-string">
                {value[1].replace(/^(["'`])(.*)\1$/m, '$2')}
            </span>  
            <span className="cb-quotationmark">
                "
            </span>
        </>
    )
}

export function insertBoolAttributes(value) {
    return (
        <>
            <span className="cb-space">
                &#32;
            </span>  
            <span className="cb-attributebool">
                {value}
            </span>
        </>
    )
}

export function insertInnerHtml(value) {
    return (
        <span className="cb-innerhtml"> 
            {value}
        </span>
    )
}

/* Core */

/*
  * Split all attributes from a HTML Tag. 
  * example: <input type="button" class="btn" disabled>
  * => [ 'input', 'type="button"', 'class="btn"', 'disabled' ]
*/
export function splitTag(input) {
    return input?.match(new RegExp(`(\/?\\w+)=?([\'\"\`])?.*?\\2`, 'gsm')) || false
}
