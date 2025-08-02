document.getElementById('startButton').addEventListener('click', function() {
  // Cambiar el mensaje de bienvenida
  document.getElementById('message').textContent = "Feliz dia a la mejor novia y esposa del mundo mundial, Te amo musho mushote mi niña linda💘";

  // Crear corazones flotantes en la pantalla
  for (let i = 0; i < 10; i++) {
    createHeart();
  }

  // Desactivar el botón después de hacer clic
  this.style.display = 'none';
});

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');

  // Posicionar el corazón en un lugar aleatorio
  const startX = Math.random() * window.innerWidth;
  const startY = window.innerHeight;

  heart.style.left = `${startX}px`;
  heart.style.top = `${startY}px`;

  // Agregar el corazón al body
  document.body.appendChild(heart);

  // Eliminar el corazón después de que termine la animación
  setTimeout(() => {
    heart.remove();
  }, 3000);
}
