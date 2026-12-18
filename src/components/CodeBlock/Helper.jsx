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

/*
  * Split all attributes from HTML Tag. 
  * example: <input type="button" class="btn" disabled>
  * => [ 'input', 'type="button"', 'class="btn"', 'disabled' ]
  * https://gist.github.com/newst4rt/d6dd7d80cc876eb1ec2b987bec215e72
*/
export function splitTag(input) {
    return input?.match(new RegExp(`(\/?\\w+)=?([\'\"\`])?.*?\\2`, 'gsm')) || false
}
