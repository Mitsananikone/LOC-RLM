import React from "react";
import styles from "./location.module.css"; // Import the CSS module

function Location() {
  return (
    <div className={styles.centerContainer}>
      <div>
        {/* Header */}
        <h2 className={styles.title}>
          <i className="fa-solid fa-map-marker-alt" aria-hidden="true"></i> Location
        </h2>

        {/* Location Image */}
        <div className={styles.imageContainer}>
          <img
            src="/images/LOCchurch.png" // Replace with your image path
            alt="LOC Church"
            className={styles.locationImage}
          />
        </div>

        {/* Description */}
        <div className={styles.description}>
          <p>
            <b>Alvin, Texas</b> is a vibrant and growing community located in the heart of Brazoria County. Known for its rich history, friendly residents, and strong sense of community, Alvin is a wonderful place to live, work, and worship.
          </p>
          <p>
           Located in the heart of Alvin, TX—just minutes from the local Buc-ee's—901 Clifford St is home to Living Oaks Church. Set on a spacious 3-acre lot, the property offers a calm, welcoming atmosphere with plenty of room to gather and connect. Its central Brazoria County location makes it easy to reach from anywhere in Alvin as well as nearby communities like Manvel, Pearland, and Friendswood.
          </p>
  
          <br />
         
        </div>

        {/* Map and Video Container */}
        <div className={styles.mapAndVideoContainer}>
          {/* Google Maps Embed */}
          <div className={styles.mapContainer}>
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3474.9039348148394!2d-95.22563009999999!3d29.431604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864085f54b7194cd%3A0xc9719f2f60efa7c8!2s901%20Clifford%20St%2C%20Alvin%2C%20TX%2077511!5e0!3m2!1sen!2sus!4v1797706678656!5m2!1sen!2sus"
              style={{ border: 0, width: "100%", height: "100%" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

         
        </div>
      </div>
    </div>
  );
}

export default Location;