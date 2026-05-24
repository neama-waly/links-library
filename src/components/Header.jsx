import { useState,useEffect } from "react";

function Header() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [bookmark, setBookmark] = useState(()=>{
    const saved = localStorage.getItem("mybooks");
    return saved ? JSON.parse(saved) : [] ;
  });
    useEffect(() => {
      localStorage.setItem("mybooks" , JSON.stringify(bookmark));

    },[bookmark])  
  const addbookmark = () => {
    if (name && url) {
      const newbookmark = { name: name, url: url };
      setBookmark([...bookmark, newbookmark]);
      setName("");
      setUrl("");
    }
  };
  const deleteall = () =>{
    setBookmark([])

  }
  const deleteOne = (indextodelete) =>{
    const update = bookmark.filter((_, index) => index!== indextodelete);
    setBookmark(update);
  }

  return(
      <>
      <h1 className="hello">Links Library  </h1>
      <input
        type="text"
        className="input"
        placeholder=" Enter website name "
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text" 
        className="input"
        placeholder=" Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}/>
      

      <button type="button" className="button" onClick={addbookmark}>add</button>
      <button type="button" className="button" onClick={deleteall}>DELETE ALL</button>
      <div >
        {bookmark.map((item, index) => (
          <div className="div" key={index}>
            <a className="links" href={item.url} target="_blank">
              {item.name}
            </a>
            <button type="button" className="dbutton"
            onClick={() => deleteOne(index)}>DELETE</button>
            
          </div>
        ))}
      </div>
    </>
  );
}
export default Header;
