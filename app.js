// const projects = [
//     {
//         id: 1,
//         name: "Cyber Punk Tee",
//         description: "100% Cotton, Neon Print",
//         price: "$29.99",
//         image: "👕" 
//     },
//     {
//         id: 2,
//         name: "Void Mug",
//         description: "Ceramic, Heat Reactive",
//         price: "$14.99",
//         image: "☕"
//     },
//     {
//         id: 3,
//         name: "Holo Sticker Pack",
//         description: "Waterproof, Holographic",
//         price: "$9.99",
//         image: "✨"
//     },
//     {
//         id: 4,
//         name: "Neon Hoodie",
//         description: "Oversized, Glow in dark",
//         price: "$59.99",
//         image: "🧥"
//     }
// ];

// // Render Projects
// const projectsGrid = document.getElementById('projects-grid');

// function renderProjects() {
//     projectGrid.innerHTML = projects.map(project => `
//         <div class="project-card glass-panel">
//             <div class="project-image">
//                 ${project.image}
//             </div>
//             <div class="project-info">
//                 <h3>${project.name}</h3>
//                 <p>${project.description}</p>
//                 <span class="price">${project.price}</span>
//                 <button class="add-btn">Add to Cart</button>
//             </div>
//         </div>
//     `).join('');
// }


// // Navbar Scroll Effect
// const navbar = document.getElementById('navbar');

// window.addEventListener('scroll', () => {
//     if (window.scrollY > 50) {
//         navbar.classList.add('scrolled');
//     } else {
//         navbar.classList.remove('scrolled');
//     }
// });

// // Initialize
// document.addEventListener('DOMContentLoaded', () => {
//     renderProducts();
// });
