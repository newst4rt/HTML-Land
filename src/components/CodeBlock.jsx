import { useEffect, useRef } from 'react';
import hljs from 'highlight.js/lib/common';
import CopyButtonPlugin from 'highlightjs-copy';
import 'highlightjs-copy/dist/highlightjs-copy.min.css';
import "highlight.js/styles/github-dark.css";

hljs.addPlugin(new CopyButtonPlugin({
    hook: (text, el) => {
        return el.dataset.copyText || text;
    }
}));

export default function CodeBlock({ code, language = 'javascript' }) {
    const codeRef = useRef(null);

    useEffect(() => {
        if (!codeRef.current) return;

        delete codeRef.current.dataset.highlighted;
        codeRef.current.textContent = code;
        codeRef.current.dataset.copyText = code;
        hljs.highlightElement(codeRef.current);
    }, [code, language]);

    return (
        <pre className="flex-grow m-auto">
            <code ref={codeRef} className={`block bg-[#22272E] select-text p-[1em] language-${language.toLowerCase()}`}>
                {code}
            </code>
        </pre>
    );
}