import express from "express";
import {getDeploymentBuildPath} from "../services/serve-service.js"

const serveRouter = express.Router();

serveRouter.use("/:deploymentId", (req, res, next) => {
    try{
        const buildPath = getDeploymentBuildPath(req.params.deploymentId);
        express.static(buildPath)(req, res, next);
    } catch(err){
        res.status(404).json({error: err.message});
    }
});

export default serveRouter;