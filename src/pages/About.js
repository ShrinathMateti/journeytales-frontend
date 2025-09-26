const About = () => {
  return (
    <div className="container p-4">
     <button className="btn btn-outline-danger mx-auto d-block mt-3">About Us</button>
      
      <div className="row">
        <div className="col-md-6">
          <h5 className="text-center text-danger mt-5 mb-3">Join Us</h5>
          <p className="lead">
            Hey there, fellow wanderer! Welcome to Journey Tales — a cozy little
            corner of the internet where I share the stories, misadventures, and
            magical moments that happen when you pack a bag and follow your
            curiosity. From sipping street-side coffee in a sleepy Vietnamese
            village to getting caught in a surprise rainstorm in Rome, every
            trip has left me with more than just souvenirs — it’s the people,
            the places, the unexpected detours that truly shape the journey.
            This blog is my travel journal, filled with snapshots of life on the
            road, reflections from quiet train rides, and plenty of laughs along
            the way. Whether you're a seasoned traveler or just someone who
            dreams of distant places, I hope my tales inspire you to explore
            more, fear less, and find joy in the journey itself.
          </p>
        </div>
        <div className="col-md-6">
          <img
            className="mx-auto d-block"
            src="https://img.freepik.com/premium-vector/illustration-vector-graphic-cartoon-character-blogging_516790-1495.jpg"
            alt=""
            height="450px"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
