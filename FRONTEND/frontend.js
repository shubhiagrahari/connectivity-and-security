const list = document.getElementById("list");
const loading = document.getElementById("loading");
const searchBox = document.getElementById("search");
const domainFilter = document.getElementById("select");

const applicationForm =
document.getElementById("applicationForm");

let internshipsData = [];

async function loadInternships() {

    try {

        loading.style.display = "block";

        const response = await fetch(
            "http://localhost:3000/api/internships"
        );

        const result = await response.json();

        internshipsData = result.data;

        loading.style.display = "none";

        renderInternships(
            internshipsData
        );

    } catch (error) {

        console.log(error);

        loading.style.display = "none";

        list.innerHTML = `
            <h2 style="color:red">
                Failed To Load
            </h2>

            <button onclick="loadInternships()">
                Retry
            </button>
        `;
    }
}

function renderInternships(data) {

    list.innerHTML = "";

    if (data.length === 0) {

        list.innerHTML = `
            <p style="
                color:red;
                font-weight:bold;
            ">
                No internships found.
            </p>
        `;

        return;
    }

    data.forEach(job => {

        list.innerHTML += `

        <li class="card">

            <h3 class="domain">
                ${job.domain}
            </h3>

            <h1>
                ${job.title}
            </h1>

            <p>
                <strong>Company:</strong>
                ${job.company}
            </p>

            <p>
                <strong>Location:</strong>
                ${job.location}
            </p>

            <p>
                <strong>Duration:</strong>
                ${job.duration}
            </p>

            <p>
                <strong>Stipend:</strong>
                ₹${job.stipend}
            </p>

            <button
                class="apply-btn"
            >
                Apply Now
            </button>

        </li>
        `;
    });

    document
        .querySelectorAll(".apply-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    applicationForm
                    .style.display = "block";

                    window.scrollTo({
                        top:
                        document.body
                        .scrollHeight,

                        behavior:
                        "smooth"
                    });

                }
            );
        });
}

function filterInternships() {

    const searchValue =
        searchBox.value.toLowerCase();

    const selectedDomain =
        domainFilter.value.toLowerCase();

    const filtered =
        internshipsData.filter(job => {

            const matchesSearch =

                job.title
                .toLowerCase()
                .includes(searchValue)

                ||

                job.company
                .toLowerCase()
                .includes(searchValue);

            const matchesDomain =

                selectedDomain === ""

                ||

                job.domain
                .toLowerCase()
                .includes(
                    selectedDomain
                );

            return (
                matchesSearch &&
                matchesDomain
            );
        });

    renderInternships(filtered);
}

searchBox.addEventListener(
    "input",
    filterInternships
);

domainFilter.addEventListener(
    "change",
    filterInternships
);

document
.getElementById(
    "submitApplication"
)
.addEventListener(
"click",
() => {

    const name =
    document.getElementById(
        "name"
    ).value;

    const email =
    document.getElementById(
        "email"
    ).value;

    // if (
    //     !name ||
    //     !email
    // ) {

    //     alert(
    //         "Please fill all fields"
    //     );
    if(!name || !email){
   alert("Please fill all fields");
   

        return;
    }

    alert(
        "Applied Successfully!"
    );

    document.getElementById(
        "name"
    ).value = "";

    document.getElementById(
        "email"
    ).value = "";

    applicationForm
    .style.display =
    "none";
});

loadInternships();