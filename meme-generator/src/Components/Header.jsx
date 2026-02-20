import TrollFace from "../assets/TrollFace.png"

export default function Header() {
    return (
        <header className="header">
            <img 
                src={TrollFace} 
            />
            <h1>Meme Generator</h1>
        </header>
    )
}