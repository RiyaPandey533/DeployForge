import {exec} from "child_process";
import {spawn} from "child_process";
import { fstat } from "fs";
import crypto from "crypto";
import fs from "fs";
import path from "path";

export const deployProject = async (githubURL) => {

    try{
        const deploymentId = crypto.randomUUID();
    let deploymentPath = `deployments/${deploymentId}`;

    fs.mkdirSync(deploymentPath);

    fs.mkdirSync(`${deploymentPath}/source`);
    fs.mkdirSync(`${deploymentPath}/build`);    

    //await exec(`git clone ${githubURL} ${deploymentPath}/source`);
    await runCommand(`git clone ${githubURL} ${deploymentPath}/source`);

    console.log("Project Cloned");

    await runCommand("npm install", `${deploymentPath}/source`);

    console.log("Install complete");

    await runBuild(`${deploymentPath}/source`, deploymentId);
    
   
    const distPath = path.resolve(`${deploymentPath}/source/build`);
    const buildPath = path.resolve(`${deploymentPath}/build`);

    fs.cpSync(distPath, buildPath, {recursive : true});

    console.log("Deployment Successful");
    
    return deploymentId;

    } catch (error) {
        console.log("Deployment failed");
        console.log(error);

    }
    
}

const runBuild = (cwd, deploymentId) => {
    return new Promise((resolve, reject) => {
        const buildProcess = spawn("npm", ["run", "build"], 
        {
            cwd, 
            env: {
                ...process.env,
                NODE_OPTIONS: "--openssl-legacy-provider",
                PUBLIC_URL: `/sites/${deploymentId}`,
            }
        });

        buildProcess.stdout.on("data", (data) => {
            console.log(data.toString());
        });

        buildProcess.stderr.on("data", (data) => {
            console.log(data.toString());
        });

        //console.log("Build Complete");

        buildProcess.on("close", (code) => {

            code == 0 ? resolve() : reject(new Error( `Build exited with code ${code}`));

        });

    })
};

const runCommand =  (command, cwd) => {
    return new Promise((resolve, reject) => {
        exec(command, {cwd}, (error, stdout, stderr) => {
            if(error){
                reject(error);
                return;
            }

            resolve(stdout);
        });
    });
};