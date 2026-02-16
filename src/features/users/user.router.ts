import {Router} from "express";
export class UserRouter {
    public router: Router;

    constructor() {
        this.router=Router();
        this.router.get("/", (req,res)=>{
            return res.send("Get users");
        });

        this.router=Router();
        this.router.post("/users", (req,res)=>{
            return res.send("Post users");
        });

          this.router=Router();
        this.router.delete("/users/:id", (req,res)=>{
            console.log (req.params);
            return res.send("Delete users");
        });
    }
}