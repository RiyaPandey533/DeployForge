import fs from "fs";
import path from "path";

export const getDeploymentBuildPath = (deploymentId) => {
    const buildPath = path.resolve(`deployments/${deploymentId}/build`);

    if(!fs.existsSync(buildPath)){
        throw new Error(`No build found for deployment id: ${deploymentId}`);
    }

    return buildPath;
};