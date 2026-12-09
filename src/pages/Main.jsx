import '/src/components/SpawnRow.css'
import SpawnRow from '/src/components/SpawnRow/SpawnRow'
import WindowManager from '/src/components/WindowManager'
import DotBackground from '/src/components/Background'

export default function Main({setToggleWindow, deleteLocalStorage, toggleMenu, toggleWindow}) {

    return(
        <>
            <div className="intro flex w-full absolute left-[50%] top-[50%] transform transform -translate-x-1/2 -translate-y-1/2 ">
                <p className="headline-logo flex-shrink-0 m-auto text-8xl text-center animate-[leftClip_6s_ease-out]">
                    &lt;/&gt;
                </p>
            </div>

            <WindowManager toggleWindow={toggleWindow} deleteLocalStorage={deleteLocalStorage} setToggleWindow={setToggleWindow} toggleMenu={toggleMenu}/>
        </>

    )

}