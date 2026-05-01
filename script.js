document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("resumeForm");
    const btn = document.getElementById("downloadBtn");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;

        const aboutme = document.getElementById("aboutme").value;
        const education = document.getElementById("education").value;
        const experience = document.getElementById("experience").value;
        const skills = document.getElementById("skills").value;
        const projects = document.getElementById("projects")?.value || "";
        const certifications = document.getElementById("certifications")?.value || "";
        const hobbies = document.getElementById("hobbies")?.value || "";
        const links = document.getElementById("links")?.value || "";

        const section = (title, value) => {
            if (!value.trim()) return "";
            return `
                <div class="section">
                    <h3>${title}</h3>
                    <p>${value}</p>
                </div>
            `;
        };

        document.getElementById("resumeOutput").innerHTML = `
            <div id="resume">

                <div class="name-title">${name}</div>

                ${section("About Me", aboutme)}

                <div class="section">
                    <h3>Personal Info</h3>
                    <p>Email: ${email}</p>
                    <p>Phone: ${phone}</p>
                </div>

                ${section("Education", education)}
                ${section("Experience", experience)}
                ${section("Skills", skills)}
                ${section("Projects", projects)}
                ${section("Certifications", certifications)}
                ${section("Hobbies", hobbies)}
                ${section("Links", links)}

            </div>
        `;

        btn.style.display = "block";

        btn.onclick = async function () {

            const { jsPDF } = window.jspdf;
            const element = document.getElementById("resume");

            // WAIT FOR RENDER
            await new Promise(r => setTimeout(r, 500));

            html2canvas(element, {
                scale: 3,
                useCORS: true,
                backgroundColor: "#ffffff"
            }).then(canvas => {

                const imgData = canvas.toDataURL("image/png");

                const pdf = new jsPDF("p", "pt", "a4");

                const pageWidth = pdf.internal.pageSize.getWidth();
                const pageHeight = pdf.internal.pageSize.getHeight();

                const imgWidth = pageWidth;
                const imgHeight = (canvas.height * pageWidth) / canvas.width;

                let position = 0;

                pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

                pdf.save("resume.pdf");
            });
        };
    });

});