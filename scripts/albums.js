// album data is structured as an object where each key is a unique album identifier
// each album contains title, year, genre, song list, and cover image 
// this allows for dynamic lookup and rendering album details in the modal
const albumData = {
        "yours-truly": { 
            title: "Yours Truly", 
            year: 2013,
            genre: "Pop, Contemporary R&B, Pop Soul, Dance-Pop",
            songs: "Honeymoon Avenue; Baby I; Right There; Tattooed Heart; Lovin' It; Piano; Daydreamin'; The Way (feat. Mac Miller); You'll Never Know; Almost is Never Enough (feat. Nathan Sykes); Popular Song (feat. Mika); Better Left Unsaid",
            image: "media/yourstruly.jpg",
        },
        "my-everything": {
            title: "My Everything", 
            year: 2014,
            genre: "Pop, Contemporary R&B, Electropop, Dance-Pop",
            songs: "Intro; Problem (feat. Iggy Azalea); One Last Time; Why Try; Break Free (feat. Zedd); Best Mistake (feat. Big Sean); Be My Baby (feat. Cashmere Cat); Break Your Heart Right Back (feat. Childish Gambino); Love Me Harder (with The Weeknd); Just a Little Bit of Your Heart; Hands on Me (feat. A$AP Ferg); My Everything; Bang Bang (with Jessie J and Nicki Minaj)",
            image: "media/myeverything.jpg",
        },
        "dangerous-woman": {
            title: "Dangerous Woman", 
            year: 2016,
            genre: "Dance-Pop, Contemporary R&B, Pop Soul, Electropop, Alternative R&B, Trap ",
            songs: "Moonlight; Dangerous Woman; Be Alright; Into You; Side to Side (feat. Nicki Minaj); Let Me Love You (feat. Lil Wayne); Greedy; Leave Me Lonely (feat. Macy Gray); Everyday (feat. Future); Sometimes; I Don't Care; Bad Decisions; Touch It; Knew Better / Forever Boy; Thinking Bout You",
            image: "media/dangerouswoman.jpg",
        },
        "sweetener": {
            title: "Sweetener", 
            year: 2018,
            genre: "Contemporary R&B, Electropop, Pop, Alternative R&B, Dance-Pop, Trap, Trap Soul",
            songs: "raindrops (an angel cried); blazed (feat. Pharrell Williams); the light is coming (feat. Nicki Minaj); R.E. M.; God is a woman; sweetener; successful; everytime; breathin; no tears left to cry; borderline (feat. Missy Elliott); better off; goodnight n go; pete davidson; get well soon",
            image: "media/sweetener.jpg",
        },
        "thank-u-next": {
            title: "thank u, next", 
            year: 2019,
            genre: "Pop, Contemporary R&B, Trap, Electropop, Trap Soul, Alt-Pop ",
            songs: "imagine; needy; NASA; bloodline; fake smile; bad idea; make up; ghostin; in my head; thank u, next; break up with your girlfriend, i'm bored",
            image: "media/thankunext.jpg",
        },
        "positions": {
            title: "Positions", 
            year: 2020,
            genre: "Pop, Contemporary R&B, Pop Soul, Trap, Pop Rap, Trap Soul",
            songs: "shut up; 34+35; motive (feat. Doja Cat); just like magic; off the table (feat. The Weeknd); six thirty; safety net (feat. Ty Dolla $ign); my hair; nasty; west side; love language; positions; obvious; pov",
            image: "media/positions.jpg",
        },
        "eternal-sunshine": {
            title: "enternal sunshine", 
            year: 2024,
            genre: "Contemporary R&B, Pop, Dance-Pop, Trap Soul, Pop Soul ",
            songs: "intro (end of the world); bye; don't wanna break up again; Saturn Returns Interlude; eternal sunshine; supernatural; true story; the boy is mine; yes, and?; we can't be friends; i wish i hated you; imperfect for you; ordinary things (feat. Nonna",
            image: "media/eternalsunshine.jpg",
        }, 
        "brighter-days": {
            title: "enternal sunshine deluxe: brighter days ahead", 
            year: 2025,
            genre: "Contemporary R&B, Pop, Dance-Pop, Trap Soul, Pop Soul ",
            songs: "intro (end of the world); bye; don't wanna break up again; Saturn Returns Interlude; eternal sunshine; supernatural; true story; the boy is mine; yes, and?; we can't be friends; i wish i hated you; imperfect for you; ordinary things (feat. Nonna; intro (end of the world) [extended]; twilight zone; warm; dandelion; past life; Hampstead",
            image: "media/brighterdays.jpg",
        }
      };

      // waits for DOM to fully load before executing the script
      // ensures all album elements are available 
      document.addEventListener('DOMContentLoaded', function() {
        const modal = document.getElementById('songsModal');
        const modalTitle = document.getElementById('modalAlbumTitle');
        const modalContent = document.getElementById('modalContent');
        const closeBtn = document.querySelector('.close-modal');
        
        // iterates over each album container in the grid
        // sets up media images (CDs) for each album
        document.querySelectorAll('.album-container').forEach(album => {
          const albumId = album.getAttribute('data-album');
          const mediaContainer = album.querySelector('.album-media');
          mediaContainer.innerHTML = `<img src="media/cd.png" alt="CD">`;
          
          // Adds click event for modal
          // when clicked, retreives album data and populates the modal with album details
          album.addEventListener('click', function() {
            const album = albumData[albumId];
            
            // populate modal with album data
            // uses template literals to dynamically insert content into modal 
            modalTitle.textContent = `${album.title} - (${album.year})`;
            modalContent.innerHTML = `
              <div class="album-info">
                <img src="${album.image}" alt="${album.title}" class="modal-album-cover">
                <div class="album-details">
                  <div class="album-meta">
                    <div class="album-meta-row">
                      <span class="meta-label">Released:</span>
                      <span class="meta-value">${album.year}</span>
                    </div>
                    <div class="album-meta-row">
                      <span class="meta-label">Genre:</span>
                      <span class="meta-value">${album.genre}</span>
                    </div>
                    <div class="album-meta-row">
                      <span class="meta-label">Songs:</span>
                      <span class="meta-value">${album.songs}</span>
                    </div>
                  </div>
                </div>
              </div>
            `;
            
            // shows modal overlay by setting display to flex
            // uses short timeout to trigger modal's scale and opacity animantion 
            modal.style.display = 'flex';
            setTimeout(() => {
              document.querySelector('.songs-modal').classList.add('active');
            }, 10);
          });
        });
        
        // closes modal when clicking X button
        closeBtn.addEventListener('click', closeModal);
        
        // closes modal when clicking outside content
        modal.addEventListener('click', function(e) {
          if (e.target === modal) {
            closeModal();
          }
        });
        
        // handles modal closing process 
        // removes active class to trigger exit animation, hides modal after transition
        function closeModal() {
          document.querySelector('.songs-modal').classList.remove('active');
          setTimeout(() => {
            modal.style.display = 'none';
          }, 300);
        }
      });
      