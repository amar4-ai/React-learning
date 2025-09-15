import AmarPic from './assets/Amar.jpg'
function Card(){
    
return (
   <div className="card">
    <img className="card-image" src={AmarPic} alt="profile picture" />
    <h2 className="card-title">AK Coding</h2>
    <p>I am learning React  libraries </p>
   </div>
);
}
export default Card