// // //es6 script 
// // import express from "express" ;
// // const app = express() ;

// // const userdata = [
// //     {
// //         id: 1,
// //         name: "Abhinav",
// //         class: "CSE-11",
// //         reg: "newdata"
// //     },
// //     {
// //         id: 2,
// //         name: "Rahul",
// //         class: "CSE-11",
// //         reg: "olddata"
// //     },
// //     {
// //         id: 3,
// //         name: "Aman",
// //         class: "CSE-11",
// //         reg: "newdata"
// //     }
// // ];

// // app.get("/",(req,res)=>{
// //     res.status(200).json({
// //         message: " welcome" , 
// //     });
// // });

// // const port  = 3000 ;
// // app.listen(port,()=>{
// //     console.log(`server is running on ${port}`) ; 
// // })



// // import express  from "express";

// // const app=express ();

// // const userdata = [
// //     {
// //         id: 1,
// //         name: "Abhinav",
// //         class: "CSE-11",
// //         reg: "newdata"
// //     },
// //     {   
// //         id: 2,
// //         name: "Rahul",
// //         class: "CSE-11",
// //         reg: "olddata"
// //     },
// //     {
// //         id: 3,
// //         name: "Aman",
// //         class: "CSE-11",
// //         reg: "newdata"
// //     }
// // ];

// // app.get("/",(req,res)=>{
// //     res.send("akshay yadav ")

// //     })

// // app.get("/user",(req,res)=>{
// //     res.send("Welcome user")

// //     })
// //     app.get("/registered",(req,res)=>{
// //     res.send("akshay yadav ")

// //     })

// //     app.get("/user/:id",(req,res)=>{
   
// //     })

    

// //     app.post("/create",(req,res)=>{
// //     res.send("akshay yadav ")

// //     })

// //     app.put("/edit/:id",(req,res)=>{
// //     res.send("akshay yadav ")

// //     })

// // app.delete("/delete/:id",(req,res)=>{
// //     res.send("akshay yadav ")

// //     })

// //     app.get("/register",(req,res)=>{
// //     res.send("akshay yadav ")

// //     })



// //     app.listen(3000,()=>{
// //         console.log(`server is running `)
// //     })


// //     app.post("/create" , (req,res) =>{
// //         try{
// //             const{new , emial} = req.body;
// //             g   }
// //     })







// import express from "express"; // imports the express function 

// const app = express(); // create a app for the express function
// const port = 3000; // port on which the server runs 

// app.use(express.json());  //it is middleware which  parse the json file into html for the  req.body to recevive the data
// serverelement.user{

// }
// const userdata = [  //array containing objects // array sored in server memory      
//     {
//         id: 1,
//         name: "Abhinav",
//         class: "CSE-11",
//         reg: "newdata"
//     },
//     {
//         id: 2,
//         name: "Rahul",
//         class: "CSE-11",
//         reg: "olddata"
//     },
//     {
//         id: 3,
//         name: "Aman",
//         class: "CSE-11",
//         reg: "newdata"
//     }
// ];

// const newUser[
//     {

//     }
// ]

// // Home route
// app.get("/", (req, res) => {
//     res.status(200).json({
//         message: "Welcome to the server"
//     });
// });

// // Get all users
// app.get("/user", (req, res) => {
//     res.status(200).json({
//         message: "All users",
//         users: userdata
//     });
// });

// // Get user by ID
// app.get("/user/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const user = userdata.find((user) => user.id === id);
//     try{
//         const id  = req.params,id ;
//         const user = userdata.find(u) => u.id == id );
//         if(!user){
//             return res.statis(400).json({messfae:"user notfound"})
//         }
//         res.statud(200).json(message "data recevided")
//     }

//     if (!user) {
//         return res.status(404).json({
//             message: "User not found"
//         });
//     }

//     res.status(200).json({
//         message: "User found",
//         user
//     });
// });

// // Get registered users
// app.get("/registered", (req, res) => {
//     const registeredUsers = userdata.filter(
//         (user) => user.reg === "newdata"
//     );

//     res.status(200).json({
//         message: "Registered users",
//         users: registeredUsers
//     });
// });

// // Register route
// app.get("/register", (req, res) => {
//     res.status(200).json({
//         message: "Register endpoint"
//     });
// });

// // Create user
// app.post("/create", (req, res) => {
//     try {
//         const { name, class: userClass, reg } = req.body;

//         if (!name || !userClass || !reg) {
//             return res.status(400).json({
//                 message: "name, class and reg are required"
//             });
//         }

//         const newId =
//             userdata.length > 0
//                 ? Math.max(...userdata.map((user) => user.id)) + 1
//                 : 1;

//         const newUser = {
//             id: newId,
//             name,
//             class: userClass,
//             reg
//         };

//         userdata.push(newUser);

//         res.status(201).json({
//             message: "User created successfully",
//             user: newUser
//         });
//     } catch (error) {
//         res.status(500).json({
//             message: "Something went wrong",
//             error: error.message
//         });
//     }
// });

// // Edit user
// app.put("/edit/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const user = userdata.find((user) => user.id === id);

//     if (!user) {
//         return res.status(404).json({
//             message: "User not found"
//         });
//     }

//     const { name, class: userClass, reg } = req.body;

//     if (name !== undefined) {
//         user.name = name;
//     }

//     if (userClass !== undefined) {
//         user.class = userClass;
//     }

//     if (reg !== undefined) {
//         user.reg = reg;
//     }

//     res.status(200).json({
//         message: "User updated successfully",
//         user
//     });
// });

// // Delete user
// app.delete("/delete/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const index = userdata.findIndex((user) => user.id === id);

//     if (index === -1) {
//         return res.status(404).json({
//             message: "User not found"
//         });
//     }

//     const deletedUser = userdata.splice(index, 1)[0];

//     res.status(200).json({
//         message: "User deleted successfully",
//         user: deletedUser
//     });
// });

// // Start server
// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });




// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// import connecting from "./db.js";

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// const port = 3000;

// // Start database connection and server
// const startServer = async () => {
//     await connecting();

//     app.listen(port, () => {
//         console.log(`Server running on http://localhost:${port}`);
//     });
// };

// startServer();
// const userdata = [
//     {
//         id: 1,
//         name: "Abhinav",
//         class: "CSE-11",
//         reg: "newdata"
//     },
//     {
//         id: 2,
//         name: "Rahul",
//         class: "CSE-11",
//         reg: "olddata"
//     },
//     {
//         id: 3,
//         name: "Aman",
//         class: "CSE-11",
//         reg: "newdata"
//     }
// ];

// // Home route
// app.get("/", (req, res) => {
//     res.status(200).json({
//         message: "Welcome to the server"
//     });
// });

// // Get all users
// app.get("/user", (req, res) => {
//     res.status(200).json({
//         message: "All users",
//         users: userdata
//     });
// });

// // Get user by ID
// app.get("/user/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const user = userdata.find((user) => user.id === id);

//     if (!user) {
//         return res.status(404).json({
//             message: "User not found"
//         });
//     }

//     res.status(200).json({
//         message: "User found",
//         user: user
//     });
// });

// // Get registered users
// app.get("/registered", (req, res) => {
//     const registeredUsers = userdata.filter(
//         (user) => user.reg === "newdata"
//     );

//     res.status(200).json({
//         message: "Registered users",
//         users: registeredUsers
//     });
// });

// // Register route
// app.get("/register", (req, res) => {
//     res.status(200).json({
//         message: "Register endpoint"
//     });
// });

// // Create a new user
// app.post("/create", (req, res) => {
//     try {
//         const { name, class: userClass, reg } = req.body;

//         if (!name || !userClass || !reg) {
//             return res.status(400).json({
//                 message: "name, class and reg are required"
//             });
//         }

//         const newId =
//             userdata.length > 0
//                 ? Math.max(...userdata.map((user) => user.id)) + 1
//                 : 1;

//         const newUser = {
//             id: newId,
//             name: name,
//             class: userClass,
//             reg: reg
//         };

//         userdata.push(newUser);

//         res.status(201).json({
//             message: "User created successfully",
//             user: newUser
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: "Something went wrong",
//             error: error.message
//         });
//     }
// });




// app.post("/login", (req, res) => {

//   // Get data sent by login.jsx
//   const { name, reg } = req.body;

//   console.log("Login request:", req.body);

//   // Check if fields are provided
//   if (!name || !reg) {
//     return res.status(400).json({
//       message: "Name and registration are required"
//     });
//   }

//   // Find user
//   const user = userdata.find(
//     (user) =>
//       user.name.toLowerCase() === name.toLowerCase() &&
//       user.reg === reg
//   );

//   // User not found
//   if (!user) {
//     return res.status(404).json({
//       message: "Invalid name or registration"
//     });
//   }

//   // User found
//   res.status(200).json({
//     message: "Login successful",
//     user: user
//   });
// });


// // Edit user
// app.put("/edit/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const user = userdata.find((user) => user.id === id);

//     if (!user) {
//         return res.status(404).json({
//             message: "User not found"
//         });
//     }

//     if(user==-1){
//         return res.status(400).json ({message:"user not found"})
//     }

//     userdata[index] = {
//         id,
//         name,
//         email,
//     }

//     const { name, class: userClass, reg } = req.body;

//     if (name !== undefined) {
//         user.name = name;
//     }

//     if (userClass !== undefined) {
//         user.class = userClass;
//     }

//     if (reg !== undefined) {
//         user.reg = reg;
//     }

//     res.status(200).json({
//         message: "User updated successfully",
//         user: user
//     });
// });

// // Delete user
// app.delete("/delete/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const index = userdata.findIndex((user) => user.id === id);

//     if (index === -1) {
//         return res.status(404).json({
//             message: "User not found"
//         });
//     }

//     const deletedUser = userdata.splice(index, 1)[0];

//     res.status(200).json({
//         message: "User deleted successfully",
//         user: deletedUser
//     });
// });

// // Start server
// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });




import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connecting from "./db.js";

import Student from "./model/student.js";

dotenv.config();

const app = express();
const port = 3000;


app.use(cors());
app.use(express.json());


const userdata = [
    {
        id: 1,
        name: "Abhinav",
        class: "CSE-11",
        reg: "newdata"
    },
    {
        id: 2,
        name: "Rahul",
        class: "CSE-11",
        reg: "olddata"
    },
    {
        id: 3,
        name: "Aman",
        class: "CSE-11",
        reg: "newdata"
    }
];


app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the server"
    });
});


app.get("/user", (req, res) => {
    res.status(200).json({
        message: "All users",
        users: userdata
    });
});


app.get("/user/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = userdata.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json({
        message: "User found",
        user: user
    });
});

app.get("/registered", (req, res) => {
    const registeredUsers = userdata.filter(
        user => user.reg === "newdata"
    );

    res.status(200).json({
        message: "Registered users",
        users: registeredUsers
    });
});


app.get("/register", (req, res) => {
    res.status(200).json({
        message: "Register endpoint"
    });
});


app.post("/test-db", async (req, res) => {
    try {
        const student = await Student.create({
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            course: "MERN Stack"
        });

        res.status(201).json({
            message: "Data inserted successfully!",
            data: student
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.get("/test-db", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Data fetched successfully!",
            data: students
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});



app.post("/create", (req, res) => {
    try {
        const { name, class: userClass, reg } = req.body;

        if (!name || !userClass || !reg) {
            return res.status(400).json({
                message: "name, class and reg are required"
            });
        }

        const newId = userdata.length > 0
            ? Math.max(...userdata.map(user => user.id)) + 1
            : 1;

        const newUser = {
            id: newId,
            name: name,
            class: userClass,
            reg: reg
        };

        userdata.push(newUser);

        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
});


app.post("/login", (req, res) => {

    const { name, reg } = req.body;

    console.log("Login request:", req.body);

    if (!name || !reg) {
        return res.status(400).json({
            message: "Name and registration are required"
        });
    }

    const user = userdata.find(
        user =>
            user.name.toLowerCase() === name.toLowerCase() &&
            user.reg === reg
    );

    if (!user) {
        return res.status(404).json({
            message: "Invalid name or registration"
        });
    }

    res.status(200).json({
        message: "Login successful",
        user: user
    });
});


app.put("/edit/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = userdata.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const { name, class: userClass, reg } = req.body;

    if (name !== undefined) {
        user.name = name;
    }

    if (userClass !== undefined) {
        user.class = userClass;
    }

    if (reg !== undefined) {
        user.reg = reg;
    }

    res.status(200).json({
        message: "User updated successfully",
        user: user
    });
});


app.delete("/delete/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = userdata.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const deletedUser = userdata.splice(index, 1)[0];

    res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser
    });
});


connecting()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    })
    .catch(error => {
        console.log("Database connection failed:", error.message);
    });
