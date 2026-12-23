import React from "react";

export let langContext = React.createContext();

export default function LangContextProvider(props) {

    const [isEng, setIsEng] = React.useState(false);
    const changeLang = () => {
        setIsEng(!isEng);
    }
    

    return <langContext.Provider value={{isEng, changeLang}}>
        {props.children}
    </langContext.Provider>
}