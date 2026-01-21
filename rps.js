let score = JSON.parse(localStorage.getItem("score")) || {
        wins: 0,
        losses: 0,
        ties: 0,
      };

      let isautoplay = false;
      let intervalId;
      
      function scoreupdate() {
        document.querySelector(
          ".scoreview"
        ).innerHTML = `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;
      }


      function autoplay() {
        if (!isautoplay) {
          intervalId = setInterval(() => {
            const playermove = pickcompmove();
            playgame(playermove);
          }, 1000);
          isautoplay = true;
        } else {
          clearInterval(intervalId);
          isautoplay = false;
        }
      }

      document.querySelector('.rps-rock').addEventListener('click', () => {
        playgame('✊')
      })

      document.querySelector('.rps-paper').addEventListener('click', () => {      
        playgame('🖐')
      })

      document.querySelector('.rps-scissors').addEventListener('click', () => {
        playgame('✌')
      })

      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r') {
          playgame('✊')
        } else if (event.key === 'p') {
          playgame('🖐')
        } else if (event.key === 's') {
          playgame('✌')
        }
      })

      function playgame(playermove) {
        const compmove = pickcompmove();

        let result = "";
        if (playermove === "✌") {
          if (compmove === "✊") {
            result = "You lose!";
          } else if (compmove === "🖐") {
            result = "You win.";
          } else if (compmove === "✌") {
            result = "tie.";
          }
        } else if (playermove === "🖐") {
          if (compmove === "✊") {
            result = "You win.";
          } else if (compmove === "🖐") {
            result = "tie.";
          } else if (compmove === "✌") {
            result = "You lose!";
          }
        } else if (playermove === "✊") {
          if (compmove === "✊") {
            result = "tie.";
          } else if (compmove === "🖐") {
            result = "You lose!";
          } else if (compmove === "✌") {
            result = "You win.";
          }
        }

        if (result === "You win.") {
          score.wins++;
        } else if (result === "You lose!") {
          score.losses++;
        } else if (result === "tie.") {
          score.ties++;
        }

        localStorage.setItem("score", JSON.stringify(score));

        scoreupdate();

        document.querySelector(".resultview").innerHTML = result;

        document.querySelector(
          ".movesview"
        ).innerHTML = `You-${playermove}  :  Computer-${compmove}`;
      }


      function pickcompmove() {
        const ranum = Math.random();
        let compmove = "";

        if (ranum >= 0 && ranum < 1 / 3) {
          compmove = "✊";
        } else if (ranum >= 1 / 3 && ranum < 2 / 3) {
          compmove = "🖐";
        } else if (ranum >= 2 / 3 && ranum < 1) {
          compmove = "✌";
        }

        return compmove;
      }

        scoreupdate();