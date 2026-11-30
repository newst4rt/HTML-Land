/*
Content Security Policy (CSP) explaint:

default-src 'none' - no external ressources
script-src 'none' : inline Javascript is not allowed
style-src 'unsafe-inline' : inline CSS is allowed.
img-src data : image over url are allowed
connect-src 'none' : block fetch, XHR, websocket 
form-action 'none : formula can't invoke targets

*/
export const defaultHTML = 
`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Playbrowser</title>
</head>

<body>
    <main>
        <!-- Use the main block to write your code -->
        <div class="play-container">
            <img src="/src/assets/logo.png" height="105" alt="Logo">
            <h2>Playbrowser</h2>
        </div>
    </main>
</body>
</html>
`;

export const defaultCSS = 
`h2 {
    margin: 0
}

.play-container {
    display: block;
    height: 100%;
    margin: auto;
    text-align: center;
    align-content: center;
}

.play-container h2 {
    letter-spacing: 8px;
    text-transform: uppercase;
}`;

export const defaultCSSGlobal =
`html {
    height: 99%;
    width: 100%;
    background-color: #1E1E1E;
    color: white;
}

body, main {
    height: 99%;
}
`;

export const defaultHeaderMeta =
`
<meta
    http-equiv="Content-Security-Policy"
    content="
        connect-src 'none';
    "
>
`