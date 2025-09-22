document.addEventListener("DOMContentLoaded", () => {
    if (sessionStorage.getItem("isLoggedIn") !== "true") {
        window.location.replace("login.html");
        return;
    }
    
    const logoutBtn = document.getElementById("logout-btn");
    const doctorListContainer = document.getElementById("doctor-list");

    logoutBtn.addEventListener("click", () => {
        sessionStorage.removeItem("isLoggedIn");
        window.location.replace("index.html");
    });
    
    const mockDoctorData = [
        { id: 1, name: "Dr. Ananya Sharma", specialty: "MD, Dermatology", experience: "12+ years of experience.", imageUrl: "https://images.unsplash.com/photo-1580852300654-03ab8572ca60?q=80&w=200" },
        { id: 2, name: "Dr. Rohan Verma", specialty: "MBBS, DDVL", experience: "Specializes in acne management.", imageUrl: "https://images.unsplash.com/photo-1622253692010-33352da69e0d?q=80&w=200" },
        { id: 3, name: "Dr. Priya Desai", specialty: "MD, FAAD", experience: "Expert in pediatric dermatology.", imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200" }
    ];

    const fetchDoctors = () => {
        doctorListContainer.innerHTML = `<p class="text-muted-foreground">Loading doctors...</p>`;
        // API INTEGRATION POINT
        setTimeout(() => {
            renderDoctors(mockDoctorData);
        }, 500);
    };

    const renderDoctors = (doctors) => {
        doctorListContainer.innerHTML = "";
        
        doctors.forEach((doctor, index) => {
            const doctorCard = document.createElement("div");
            // Added animation attributes
            doctorCard.setAttribute('data-animate', '');
            doctorCard.style.transitionDelay = `${index * 100}ms`;
            doctorCard.className = "card-hover bg-card p-6 rounded-lg border text-center";
            doctorCard.innerHTML = `
                <img class="w-32 h-32 rounded-full mx-auto mb-4" src="${doctor.imageUrl}" alt="${doctor.name}">
                <h3 class="text-xl font-bold text-card-foreground">${doctor.name}</h3>
                <p class="text-primary font-semibold">${doctor.specialty}</p>
                <p class="mt-2 text-muted-foreground text-sm">${doctor.experience}</p>
                <button data-doctor-name="${doctor.name}" class="book-btn mt-4 w-full bg-primary text-primary-foreground font-semibold py-2 rounded-md hover:opacity-90 transition-opacity">
                    Book Appointment
                </button>
            `;
            doctorListContainer.appendChild(doctorCard);
        });
        
        // Trigger animations for the newly added cards
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll("#doctor-list [data-animate]").forEach(el => observer.observe(el));
    };
    
    doctorListContainer.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('book-btn')) {
            const doctorName = e.target.getAttribute('data-doctor-name');
            alert(`Booking feature for ${doctorName} is not yet implemented.`);
        }
    });

    fetchDoctors();
    lucide.createIcons();
});