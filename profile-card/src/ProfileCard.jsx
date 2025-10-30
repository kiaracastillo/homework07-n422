
import React from "react";
import "./ProfileCard.css";


function ProfileCard() {
  return (

    <section className="pc-root">
      <article className="pc-card" role="region" aria-labelledby="pc-name">
        <header className="pc-header">
          <h1 id="pc-name" className="pc-name">Art the Clown</h1>

        
          <img src="/images/art.jpg" className="pc-img" alt="Art the Clown portrait" />
        </header>

        <p className="pc-bio">
         Art the Clown is the main antagonist of Damien Leone's Terrifier franchise.

He is a demonic clown with mime-like qualities who appears on Halloween nights to wreak havoc
 and torture others. After being resurrected by "The Little Pale Girl", 
 Art became immortal and invulnerable. The character appears in many of director Damien Leone's works, 
 originating in the short film The 9th Circle before taking on a more prominent role in feature
  horror films
        </p>

     <div className="pc-divider" aria-hidden="true"></div>

        <h2 className="pc-subtitle">Favorites</h2>

        <ul className="pc-list" aria-label="Three favorite things">
        
          <li>
            <span className="pc-fav-label">Prop:</span> Ebony & ivory face paint with a tiny hat
          </li>
         
          <li>
            <span className="pc-fav-label">Stage:</span> Deserted fairgrounds & late-night streets
          </li>
         
          <li>
            <span className="pc-fav-label">Aesthetic:</span> Black & white minimalism with a red accent
          </li>
        </ul>

      </article>


    </section>
  );
}

export default ProfileCard;
