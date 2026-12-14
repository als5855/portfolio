export async function gradation(params) {
  const graps = document.querySelectorAll(".skillGrapBox");

  graps.forEach( gap  => {
      const num = gap.dataset.num;
      gap.style.setProperty("--skill-percent", `${num}%`);
    })
  ;
}