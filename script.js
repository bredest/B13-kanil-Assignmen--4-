// Initial job data
const initialJobs = [
    {
        id: 1,
        companyName: "Google",
        position: "Software Engineer",
        location: "Mountain View, CA",
        type: "Full-time",
        salary: "$150,000 - $200,000",
        description: "Join our team to build next-generation search technologies and improve how the world accesses information.",
        status: "Applied"
    },
    {
        id: 2,
        companyName: "Meta",
        position: "Product Designer",
        location: "Menlo Park, CA",
        type: "Remote",
        salary: "$130,000 - $180,000",
        description: "Work on the future of social connection through VR and advanced interface design for billions of users.",
        status: "Applied"
    },
    {
        id: 3,
        companyName: "Amazon",
        position: "Cloud Architect",
        location: "Seattle, WA",
        type: "Hybrid",
        salary: "$160,000 - $210,000",
        description: "Help enterprises scale their infrastructure on AWS using the latest cloud-native services and best practices.",
        status: "Applied"
    },
    {
        id: 4,
        companyName: "Netflix",
        position: "UI Developer",
        location: "Los Gatos, CA",
        type: "Full-time",
        salary: "$180,000 - $250,000",
        description: "Build high-performance streaming experiences that delight millions of viewers across all devices worldwide.",
        status: "Applied"
    },
    {
        id: 5,
        companyName: "Tesla",
        position: "Software Engineer (Autopilot)",
        location: "Austin, TX",
        type: "Full-time",
        salary: "$140,000 - $190,000",
        description: "Develop the core software powering the world's most advanced autonomous driving systems.",
        status: "Applied"
    },
    {
        id: 6,
        companyName: "Spotify",
        position: "Data Scientist",
        location: "New York, NY",
        type: "Remote",
        salary: "$120,000 - $170,000",
        description: "Analyze music trends and listener data to personalizing the soundtrack of people's lives through ML.",
        status: "Applied"
    },
    {
        id: 7,
        companyName: "Stripe",
        position: "Backend Engineer",
        location: "San Francisco, CA",
        type: "Hybrid",
        salary: "$155,000 - $205,000",
        description: "Architect the financial infrastructure of the internet, making it easier for businesses to grow globally.",
        status: "Applied"
    },
    {
        id: 8,
        companyName: "Airbnb",
        position: "Mobile Engineer",
        location: "Remote",
        type: "Remote",
        salary: "$145,000 - $195,000",
        description: "Create seamless travel experiences for guests and hosts on our world-class mobile applications.",
        status: "Applied"
    }
];

// State
let jobs = [...initialJobs];
let currentTab = 'all';

// DOM Elements
const jobGrid = document.getElementById('job-grid');
const emptyState = document.getElementById('empty-state');
const totalCountEl = document.getElementById('total-jobs');
const interviewCountEl = document.getElementById('interview-count');
const rejectedCountEl = document.getElementById('rejected-count');
const tabCountEl = document.getElementById('tab-count');
const tabAll = document.getElementById('tab-all');
const tabInterview = document.getElementById('tab-interview');
const tabRejected = document.getElementById('tab-rejected');

// Render Functions
function render() {
    // Filter jobs based on current tab
    const filteredJobs = jobs.filter(job => {
        if (currentTab === 'all') return true;
        return job.status.toLowerCase() === currentTab.toLowerCase();
    });

    // Update Counts
    totalCountEl.textContent = jobs.length;
    interviewCountEl.textContent = jobs.filter(j => j.status === 'Interview').length;
    rejectedCountEl.textContent = jobs.filter(j => j.status === 'Rejected').length;
    tabCountEl.textContent = filteredJobs.length;

    // Clear Grid
    jobGrid.innerHTML = '';

    if (filteredJobs.length === 0) {
        showEmptyState();
        return;
    }

    emptyState.classList.add('hidden');
    jobGrid.classList.remove('hidden');

    // Create Cards
    filteredJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = "bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-4">
                    <div class="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center font-bold text-gray-400">
                        ${job.companyName.charAt(0)}
                    </div>
                    <button onclick="deleteJob(${job.id})" class="p-2 text-gray-400 hover:text-red-500 transition-colors">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                </div>
                <h3 class="font-bold text-lg mb-1">${job.position}</h3>
                <p class="text-blue-600 font-medium text-sm mb-3">${job.companyName}</p>
                <div class="flex flex-wrap gap-2 mb-4">
                    <span class="px-3 py-1 bg-gray-50 text-gray-500 rounded-full text-xs font-semibold">${job.type}</span>
                    <span class="px-3 py-1 bg-gray-50 text-gray-500 rounded-full text-xs font-semibold">${job.location}</span>
                </div>
                <p class="text-gray-500 text-sm line-clamp-2 mb-4">${job.description}</p>
                <div class="flex items-center text-gray-700 font-bold text-sm mb-6">
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    ${job.salary}
                </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
                <button onclick="updateStatus(${job.id}, 'Interview')" 
                    class="${job.status === 'Interview' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-600'} py-2.5 rounded-xl text-sm font-bold transition-all">
                    Interview
                </button>
                <button onclick="updateStatus(${job.id}, 'Rejected')" 
                    class="${job.status === 'Rejected' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600'} py-2.5 rounded-xl text-sm font-bold transition-all">
                    Rejected
                </button>
            </div>
        `;
        jobGrid.appendChild(card);
    });
}

function showEmptyState() {
    jobGrid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    
    const imgEl = document.getElementById('empty-img');
    const titleEl = document.getElementById('empty-title');
    const subtitleEl = document.getElementById('empty-subtitle');

    if (currentTab === 'interview') {
        imgEl.src = "jobs.png";
        titleEl.textContent = "No Interviews Scheduled";
        subtitleEl.textContent = "Your prepared skills will soon land you an interview!";
    } else if (currentTab === 'rejected') {
        imgEl.src = "jobs.png";
        titleEl.textContent = "Zero Rejections!";
        subtitleEl.textContent = "That's amazing! Keep the momentum going.";
    } else {
        imgEl.src = "jobs.png";
        titleEl.textContent = "No Jobs Available";
        subtitleEl.textContent = "Add some jobs to start tracking your progress.";
    }
}

// Action Functions
function updateStatus(id, newStatus) {
    jobs = jobs.map(job => {
        if (job.id === id) {
            // Toggle logic: If clicking the same status, keep it (or we could revert to 'Applied' but requirement says toggle between Interview and Rejected)
            return { ...job, status: newStatus };
        }
        return job;
    });
    render();
}

function deleteJob(id) {
    jobs = jobs.filter(job => job.id !== id);
    render();
}

// Tab Event Listeners
function switchTab(tab) {
    currentTab = tab;
    
    // Update active UI
    [tabAll, tabInterview, tabRejected].forEach(btn => {
        btn.className = "px-6 py-2 rounded-lg text-sm font-medium transition-colors text-gray-500 hover:bg-gray-50";
    });

    const activeBtn = document.getElementById(`tab-${tab}`);
    activeBtn.className = "px-6 py-2 rounded-lg text-sm font-medium transition-colors bg-blue-600 text-white shadow-sm";

    render();
}

tabAll.addEventListener('click', () => switchTab('all'));
tabInterview.addEventListener('click', () => switchTab('interview'));
tabRejected.addEventListener('click', () => switchTab('rejected'));

// Initial Render
render();
