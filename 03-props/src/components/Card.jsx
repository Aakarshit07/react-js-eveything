const Card = ({ username, age, src }) => {
  return (
    <div className="card">
      <img src={src} alt=" random images 3d render view of a modern interior" />
      <h1>
        {username}, {age}
      </h1>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur
        tempore illum, corrupti voluptatibus hic voluptas perspiciatis natus
      </p>
      <button>Lorem. 3as</button>
    </div>
  );
};

export default Card;
