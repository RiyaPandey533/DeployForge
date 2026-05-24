import express from "express";
import {deployProject} from "../services/deploy-service.js";

const deployRouter = express.Router();

deployRouter.post("/deployProject", async (req, res, err) => {
    try{
        const {githubURL} = req.body;

        const deploymentId = await deployProject(githubURL);

        res.send(`Project Deployed, DeploymentID: ${deploymentId}`);
    } catch(error) {
        res.send(error.message);
    }
   

})

export default deployRouter;