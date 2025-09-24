const Footer = ()=>{

    return(
        <div className="footer">
            <p className="hero_name">&copy;{"All Rights Reserved "}</p>
            <p className="hero_name">{"deekaydecoder@khairaat technologies"}</p>
            <p className="hero_name">{`${ new Date().getFullYear()}`}</p>
        </div>
    )
}

export default Footer