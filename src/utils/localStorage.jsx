
const employees = [
    {
        id: 1,
        firstname: "Rahul",
        email: "employee1@example.com",
        password: "123",
        taskNumbers: {
            active: 3,
            newtask: 1,
            completed: 1,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newtask: true,
                completed: false,
                failed: false,
                tasktitle: "Prepare Daily Report",
                taskdescription: "Create and submit the daily work report",
                taskdate: "2026-01-10",
                category: "Reporting"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Update Client Data",
                taskdescription: "Update client records in the system",
                taskdate: "2026-01-08",
                category: "Data Entry"
            },
            {
                active: false,
                newtask: false,
                completed: false,
                failed: true,
                tasktitle: "Team Meeting",
                taskdescription: "Attend weekly team meeting",
                taskdate: "2026-01-05",
                category: "Meeting"
            }
        ]
    },

    {
        id: 2,
        firstname: "Amit",
        email: "employee2@example.com",
        password: "123",
        taskNumbers: {
            active: 1,
            newtask: 1,
            completed: 2,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newtask: true,
                completed: false,
                failed: false,
                tasktitle: "Design Homepage",
                taskdescription: "Create UI design for homepage",
                taskdate: "2026-01-12",
                category: "Design"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Fix Login Bug",
                taskdescription: "Resolve login authentication issue",
                taskdate: "2026-01-07",
                category: "Bug Fix"
            },
            {
                active: false,
                newtask: false,
                completed: false,
                failed: true,
                tasktitle: "API Integration",
                taskdescription: "Integrate payment API",
                taskdate: "2026-01-06",
                category: "Development"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Code Review",
                taskdescription: "Review teammate's code",
                taskdate: "2026-01-09",
                category: "Review"
            }
        ]
    },

    {
        id: 3,
        firstname: "Suresh",
        email: "employee3@example.com",
        password: "123",
        taskNumbers: {
            active: 1,
            newtask: 1,
            completed: 1,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newtask: true,
                completed: false,
                failed: false,
                tasktitle: "Create Test Cases",
                taskdescription: "Write test cases for new module",
                taskdate: "2026-01-11",
                category: "Testing"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Run Regression Tests",
                taskdescription: "Perform regression testing",
                taskdate: "2026-01-08",
                category: "Testing"
            },
            {
                active: false,
                newtask: false,
                completed: false,
                failed: true,
                tasktitle: "Automation Script",
                taskdescription: "Create automation script for login",
                taskdate: "2026-01-04",
                category: "Automation"
            }
        ]
    },

    {
        id: 4,
        firstname: "Priya",
        email: "employee4@example.com",
        password: "123",
        taskNumbers: {
            active: 1,
            newtask: 1,
            completed: 2,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newtask: true,
                completed: false,
                failed: false,
                tasktitle: "Prepare Presentation",
                taskdescription: "Prepare slides for client presentation",
                taskdate: "2026-01-13",
                category: "Presentation"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Client Call",
                taskdescription: "Discuss project updates with client",
                taskdate: "2026-01-09",
                category: "Communication"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Documentation",
                taskdescription: "Update project documentation",
                taskdate: "2026-01-07",
                category: "Documentation"
            },
            {
                active: false,
                newtask: false,
                completed: false,
                failed: true,
                tasktitle: "Requirement Analysis",
                taskdescription: "Analyze new feature requirements",
                taskdate: "2026-01-05",
                category: "Analysis"
            }
        ]
    },

    {
        id: 5,
        firstname: "Vikram",
        email: "employee5@example.com",
        password: "123",
        taskNumbers: {
            active: 1,
            newtask: 1,
            completed: 1,
            failed: 1
        },
        tasks: [
            {
                active: true,
                newtask: true,
                completed: false,
                failed: false,
                tasktitle: "Database Backup",
                taskdescription: "Take daily database backup",
                taskdate: "2026-01-14",
                category: "Database"
            },
            {
                active: false,
                newtask: false,
                completed: true,
                failed: false,
                tasktitle: "Optimize Queries",
                taskdescription: "Optimize slow SQL queries",
                taskdate: "2026-01-08",
                category: "Optimization"
            },
            {
                active: false,
                newtask: false,
                completed: false,
                failed: true,
                tasktitle: "Server Monitoring",
                taskdescription: "Monitor server performance",
                taskdate: "2026-01-06",
                category: "Infrastructure"
            }
        ]
    }
];

const admin = [
    {
        id: 1,
        email: "admin@example.com",
        password: "123"
    }
];



export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return { employees, admin }

}