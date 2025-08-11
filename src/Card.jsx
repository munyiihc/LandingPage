import './Card.css';


const Card = ({ 
  title = 'Card Title', 
  text = 'Some quick example text to build on the card title and make up the bulk of the card’s content.', 
  buttonText = 'Go somewhere', 
  imageUrl="https://picsum.photos/300/200?random=1"  
}) => {

  return (
    <div className="card1" style={{ width: '18rem' }}>
      <img src={imageUrl} className="card-img-top" alt="Card image" />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{text}</p>
        <a href="#" className="btn btn-primary">{buttonText}</a>
      </div>
    </div>
  );
};
export default Card;
