import {useState, useEffect} from "react"

export default function Main() {
const [meme, setMeme] = useState({
  topText: "One does not simply",
  bottomText: "Walk into Mordor",
  randomImage: "http://i.imgflip.com/1bij.jpg"
})

const [allMemes, setAllMemes] = useState([])

 useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setAllMemes(data.data.memes))
    }, [])
    

function handleChange(event) {
  const {name, value} = event.currentTarget
  setMeme(prevMeme => ({
    ...prevMeme,
    [name]: value
  }))
}

function handleClickButton() {
  const randomIndex = Math.floor(Math.random() * allMemes.length)
  const newMemeUrl = allMemes[randomIndex].url
  setMeme(prevMeme => ({
    ...prevMeme,
    randomImage: newMemeUrl
  }))
}  

  return (
    <main>
      <div className="form">
        <label>Top Text
          <input
            type="text"
            placeholder="One does not simply"
            name="topText"
            value={meme.topText}
            onChange={handleChange}
          />
        </label>

        <label>Bottom Text
          <input
            type="text"
            placeholder="Walk into Mordor"
            name="bottomText"
            value={meme.bottomText}
            onChange={handleChange}
          />
        </label>
        <button onClick={handleClickButton}>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.randomImage} />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
  )
}