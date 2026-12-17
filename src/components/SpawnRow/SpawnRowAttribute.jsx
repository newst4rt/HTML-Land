import { useState, useEffect } from 'react';


export default function SpawnRowAttribute({idx, inputs, inputValue, inputSection, setInputs, htmlAttributes, isAdding, setIsAdding, attDesc}) {

    function spawnExplanationForAttributes(key) {
        if (explainAttribute) {
            setExplainAttribute(false)
            return
        }
        attDesc.map((x) => {
            if (x.attribute === key) {
                setExplainAttribute(x.description)
            }
        })
    }

    function handleRemove() {
        if (inputs.length < 1) return;
        setIsRemoving(true);
        setIsAdding(false)
    }

    function handleAnimationEnd({e}) {
        if (isRemoving && e.animationName === 'slideOut') {
            setIsRemoving(false);
            removeInput(idx);
        } else if (isAdding) {
             e.currentTarget.classList.remove("isNew"); 
        }
    }

    function removeInput(index) {
        if (inputs.length > 1) {
            if (explainAttribute) {
                setExplainAttribute(false)
            }
            setInputs(previous =>
                previous.filter((_, i) => i !== index)
            );
        }
    }

    function updateInput(index, key, value) {
        setInputs(previous =>
            previous.map((item, i) =>
                i === index
                    ? { ...item, [key]: value }
                    : item
            )
        );
    }

    function SelectOption({ idx, data = [], usedAttributes = [] }) {
        const used = new Set(
            usedAttributes
            .filter((_, i) => i !== idx)
            .map(item => item.inputSection)
        );
        return data
            . filter(x => !used.has(x))
            .map(x => <option key={`${idx}-${x}`} value={x}>{x}</option>);
    }

    function addRow() {
        setIsAdding(true);
        const used = new Set(inputs.map(i => i.inputSection));
        const available = htmlAttributes.find(attr => !used.has(attr)) || htmlAttributes[0];
        setInputs([...inputs, { inputSection: available, inputValue: '' }]);
    }

    const [explainAttribute, setExplainAttribute ] = useState(false)
    const [isRemoving, setIsRemoving] = useState(false);

    useEffect(() => {
        setExplainAttribute(false);
    }, [inputSection]);

    return(
        <>
            <div className={`form-row flex flex-nowrap min-h-6 ${isRemoving ? 'removing ' : ''}${idx === inputs.length-1 && isAdding ? 'isNew' : ''}`} onAnimationEnd={(e) => {handleAnimationEnd({e})}} >
                <button type="button" className={`${inputSection}-attribute bt-exp`} onClick={() => spawnExplanationForAttributes(inputSection)}>{explainAttribute ? "❌" : "❓"}</button>

                <label><select className="h-full border mr-1 border border-[var(--border)] rounded-[3px] bg-[transparent] px-2 font-semibold min-h-[27px] min-w-[80px] text-center" size="1" value={inputSection ?? ""} onChange={(e) => updateInput(idx, "inputSection", e.target.value)}
                ><SelectOption idx={idx} data={htmlAttributes} usedAttributes={inputs}/></select></label>
                <div className="attribute-textbox flex flex-grow min-w-[50px] mr-[30px]">
                    <input type="text" className="pl-1" value={inputValue ?? ""} onChange={(e) => updateInput(idx, "inputValue", e.target.value)} onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                    }}}/>
                    {inputs.length > 1 ? (<button type="button" className="minusbtn ml-1 text-[2em] relative -top-[2px]"onClick={() => handleRemove()}>-</button>) : (undefined)}       
                    <button className={`plusbtn text-[1.5em] ml-1 ${inputs.length > htmlAttributes.length-1 ? "disabled" : "active"}`} type="button" onClick={addRow}>+</button>
                </div>
            </div>
            { explainAttribute && 
                <div className="explain-attribute animated animate-slide-in">
                    <span>
                        {explainAttribute}
                    </span>
                </div>


            }
        </>
    )

}