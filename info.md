
DEVOPS
EXPANDED COMPLETE PRACTICAL HANDBOOK


All 22 questions from Sets A, B, C, D, E, P, Q, R, S, T and V


Detailed aim • objectives • theory • prerequisites • step-by-step execution • commands/configuration • command explanations • expected results • troubleshooting • viva answers



Manual scope

Coverage

Practical questions

Every Q1 and Q2 option supplied (22 in total)

Tools

Git, Docker, Jenkins, Maven/Gradle, Kubernetes, cloud VM concepts

Environment

Windows with Git Bash / VS Code, Docker Desktop, lab Jenkins and Kubernetes cluster


Student name: __________________________________________

Class / Division: _________________________________________

Roll number: ____________________________________________


DevOps Expanded Practical Handbook  |  Page 

Read This Before Starting

Use the exact practical question from your exam sheet. This handbook deliberately covers both sides of every OR question.

Commands are written for Git Bash unless stated otherwise. Docker CLI commands also work in PowerShell and the VS Code terminal.

Create a separate practice folder for each exercise unless the steps explicitly continue an earlier exercise.

Do not copy prompt symbols such as `$` into the terminal. Type only the command itself.

Save YAML files with the exact filename used in the command, and preserve indentation using spaces.

Start Docker Desktop before Docker commands. Start Minikube or connect to the lab cluster before kubectl commands.

Jenkins setup differs by lab installation and plugins. Use the lab-provided server when available and ask the instructor which agent OS is used.

Cloud provider interfaces, free tiers and pricing change. Use only the account and region approved by your instructor. Delete resources after the demonstration.

Never place real passwords, personal access tokens, private keys or cloud secrets in a source file, screenshot or public repository.

Software Verification Checklist

Tool

Verification command

Expected indication

Git

git --version

A Git version number

Docker CLI

docker --version

A Docker version number

Docker Engine

docker info

Server details; no daemon connection error

Java

java -version

Installed JDK/JRE version

Maven

mvn -version

Maven and Java details

Gradle

gradle -version

Gradle and JVM details

kubectl

kubectl version --client

Client version

Minikube

minikube status

Running cluster components

How to Present Any Practical in the Exam

State the aim in one sentence.

Explain the key concept in two or three sentences.

Show that the required software/service is available.

Execute the commands in order and explain what each important command does.

Verify the result using status, list, describe, logs or browser output.

Mention one likely error and how you would diagnose it.

Conclude that the aim was achieved.

Contents

SET-A Q1 Git setup and repository status

SET-A Q2 Jenkins build/test pipeline

SET-B Q1 and SET-V Q2 Docker container/image lifecycle

SET-B Q2 Kubernetes Service

SET-C Q1 and SET-T Q1 Git branches and merge conflicts

SET-C Q2 Dockerfile

SET-D Q1 Load distribution and scaling

SET-D Q2 Jenkins Freestyle and Git

SET-E Q1 Automatic Jenkins triggers

SET-E Q2 Kubernetes or cloud VM deployment

SET-P Q1 Maven/Gradle lifecycle

SET-P Q2 and SET-R Q2 Kubernetes Pod YAML

SET-Q Q1 Jenkins Maven/Gradle build

SET-Q Q2 Pod logs and troubleshooting

SET-R Q1 Docker logs, ports, volumes and lifecycle

SET-S Q1 Docker build, tags and custom ports

SET-S Q2 Git add, commit, log and revert

SET-T Q2 Rollback and pipeline logs

SET-V Q1 Jenkins Pipeline


DevOps Expanded Practical Handbook  |  Page 

SET-A – Q1: Install Git, configure credentials, initialize a local repository and check status

SET-A Q1  |  Difficulty: Very Easy

1. Aim

To install Git, configure the user's identity, initialize a local Git repository and check its current status.

2. Objectives

Verify that Git is installed and available in the terminal.

Set the global commit username and email address.

Create a project directory and initialize it as a repository.

Use git status to inspect the repository state.

3. Theory

Git is a distributed version control system (DVCS). It records changes to files over time and allows a user to return to earlier versions. Distributed means each clone can contain the repository history, rather than relying only on one central server.

A Git repository is a project directory whose history and configuration are maintained in a hidden `.git` directory. `git init` creates this repository metadata in the current directory.

Git records an author name and email with commits. `git config --global` sets identity values for the current operating-system user, so they apply to repositories by default. `git status` reports the current branch and whether files are untracked, modified, staged or clean.

4. Requirements / Prerequisites

Windows computer with Git for Windows installed.

Git Bash (UCRT64), PowerShell or VS Code terminal.

A name and email address to identify your commits.

5. Procedure

Open Git Bash from the Start menu or right-click the project folder and choose Git Bash Here.

Check the installation using `git --version`. If the command is not found, install Git for Windows from the official Git website, finish setup and reopen the terminal.

Configure the name and email. Replace the sample values with your own commit identity.

Run `git config --list` and verify that the values appear.

Create a folder named GitPractical using mkdir, then enter it using cd.

Run `git init`. Git creates the `.git` directory and reports that an empty repository has been initialized.

Run `git status`. Observe the branch name and the message that no commits exist yet.

Optionally open the folder in VS Code using `code .` and show the hidden `.git` folder only if hidden files are enabled.

6. Commands / Configuration

git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --list

mkdir GitPractical
cd GitPractical
git init
git status

7. Explanation of Important Commands / Fields

Command / Field

Purpose

git --version

Checks that the Git executable is installed and available on PATH.

git config --global

Writes a setting for the current Windows user, applying by default to all repositories.

user.name / user.email

Identity information recorded in commit metadata; it is not necessarily your GitHub login.

git config --list

Displays effective Git configuration values.

mkdir / cd

Creates a directory and changes the terminal's current directory.

git init

Creates repository metadata in the current directory.

git status

Shows the branch and state of tracked/untracked/staged changes.

8. Expected Output and Verification

A successful `git --version` prints a version, for example `git version 2.x.x`. The exact number varies by installation.

`git config --list` should include the configured user.name and user.email. Other configuration entries may also appear.

`git init` prints a message similar to `Initialized empty Git repository ...`. `git status` on a new repository usually reports the current branch and `No commits yet`.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

git is not recognized

Install Git for Windows, ensure Git Bash is installed and reopen the terminal so PATH changes are loaded.

Wrong username or email

Run the relevant `git config --global` command again. Check with `git config --list`.

The folder already exists

Use `cd GitPractical` if it is already present, or choose another folder name.

Branch displays master instead of main

Both are valid default branch names. Use the name shown by `git status`.

LF will be replaced by CRLF warning

This is a common Windows line-ending notice. It is not necessarily a failure.

10. What to Write / Show in Practical Record

Aim and objectives.

Git version check and identity configuration commands.

Successful git init and git status output.

Brief conclusion that the repository was initialized successfully.

Viva Questions and Answers

Q. What is Git?

Answer: Git is a distributed version control system used to track file changes and collaborate on projects.

Q. What is the difference between Git and GitHub?

Answer: Git is the version control tool; GitHub is a hosting and collaboration platform for Git repositories.

Q. What does git init do?

Answer: It initializes a repository by creating a `.git` metadata directory.

Q. What is the purpose of git status?

Answer: It shows the current branch and the state of files in the working tree and staging area.

Q. What is a repository?

Answer: A project directory together with the history and metadata managed by Git.

Q. Why configure user.name and user.email?

Answer: Git stores author identity in commit metadata.

Q. What is the .git directory?

Answer: It contains repository configuration, objects, references and other version-control metadata.

Q. What does --global mean?

Answer: The setting applies to the current operating-system user by default, rather than only one repository.


DevOps Expanded Practical Handbook  |  Page 

SET-A – Q2: Create a Jenkins Pipeline script for Build and Test stages

SET-A Q2  |  Difficulty: Easy–Medium

1. Aim

To create and execute a Declarative Jenkins Pipeline containing separate Build and Test stages.

2. Objectives

Understand the basic structure of a Jenkins Pipeline.

Create a Pipeline job from the Jenkins dashboard.

Add Build and Test stages using a Jenkinsfile-style script.

Run the job and examine the stage and console results.

3. Theory

Jenkins is an automation server used to automate software build, test and delivery tasks. A pipeline defines a repeatable sequence of actions that Jenkins executes.

A Declarative Pipeline is written using a structured syntax. The outer `pipeline` block contains an `agent` and `stages`. Each stage has a name and a `steps` block containing the work to perform.

`agent any` tells Jenkins to run the pipeline on any available agent. The sample uses `echo` steps so that the script can be demonstrated without needing a programming-language project. In a real build, these messages can be replaced with actual compile and test commands.

4. Requirements / Prerequisites

A working Jenkins server and valid login.

Permission to create a Pipeline job.

A Jenkins executor/agent that is online and has an available executor.

5. Procedure

Open the Jenkins dashboard in a browser and sign in.

Select New Item from the left menu.

Enter a job name such as `Build-Test-Pipeline`, select Pipeline and click OK.

Scroll to the Pipeline section. Choose `Pipeline script` as the definition for this basic exercise.

Paste the script shown below. Check that every opening brace has a matching closing brace.

Click Save.

Open the job and select Build Now.

Open the new build number in Build History. Inspect Stage View or Pipeline Steps, then open Console Output.

Confirm that the Build and Test messages appear and the result is SUCCESS.

6. Commands / Configuration

pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building the application'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests'
            }
        }
    }
}

7. Explanation of Important Commands / Fields

Command / Field

Purpose

pipeline

Declares a Declarative Pipeline.

agent any

Allows Jenkins to select any available agent to execute the pipeline.

stages

Contains the ordered stages of the pipeline.

stage('Build')

Creates a named stage visible in the pipeline view.

steps

Contains the commands or pipeline steps executed within a stage.

echo

Prints a message to the Jenkins build log.

Build Now

Manually schedules a new run of the job.

Console Output

Displays detailed log output for the selected build.

8. Expected Output and Verification

The pipeline view should show two stages named Build and Test. Each stage should complete successfully.

Console Output contains `Building the application` and `Running tests`. The build result should show SUCCESS.

Jenkins may show a queue delay before execution if no agent is immediately available.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Pipeline script rejected

Check spelling, quotes, parentheses and matching braces. Use the complete script shown above.

Build remains queued

Check whether an online agent and executor are available.

No Pipeline option

Check that the Pipeline plugin is installed or use the lab's configured Jenkins instance.

Permission denied

Ask the lab administrator for permission to create or run jobs.

Actual build command fails

Check whether the required compiler, runtime or build tool is installed on the agent.

10. What to Write / Show in Practical Record

Aim and objectives.

Screenshot or description of the Pipeline job configuration.

Pipeline script.

Build History / stage result and Console Output showing SUCCESS.

Viva Questions and Answers

Q. What is Jenkins?

Answer: Jenkins is an open-source automation server used for CI/CD workflows.

Q. What is a Jenkins Pipeline?

Answer: A pipeline is code that defines the stages and steps used to build, test or deploy software.

Q. What is a Jenkinsfile?

Answer: A text file that stores a Pipeline definition, usually alongside the project source code.

Q. What is an agent?

Answer: A machine or execution environment where Jenkins runs pipeline steps.

Q. What is a stage?

Answer: A logical section of a pipeline, such as Build, Test or Deploy.

Q. What does agent any mean?

Answer: Jenkins may use any available agent to execute the pipeline.

Q. What is Declarative Pipeline?

Answer: A structured Pipeline syntax that uses defined blocks such as pipeline, stages, stage and steps.

Q. How do you see why a build failed?

Answer: Open the failed build and inspect Console Output and the stage that failed.


DevOps Expanded Practical Handbook  |  Page 

SET-B – Q1 and SET-V – Q2: Create, start, stop and remove containers; manage Docker images

SET-B Q1 / SET-V Q2  |  Difficulty: Easy

1. Aim

To manage Docker images and demonstrate the container lifecycle by creating, starting, inspecting, stopping and removing a container.

2. Objectives

Verify Docker CLI and engine availability.

Pull and list an image.

Create and start a container.

Inspect running and stopped containers and view logs.

Stop and remove the container and remove the image when it is no longer needed.

3. Theory

Docker is a platform for building, distributing and running applications in containers. A container packages an application with its dependencies in an isolated runtime environment.

A Docker image is a read-only template containing the filesystem and metadata required to create containers. An image may be downloaded from a registry such as Docker Hub.

A container is a runnable instance of an image. It has a lifecycle: it can be created, started, run, stopped, restarted and removed. A stopped container still exists until it is removed.

`nginx:alpine` is a small Nginx image suitable for a quick demonstration. The commands below use a named container so that it can be managed easily.

4. Requirements / Prerequisites

Docker Desktop installed on Windows and running.

Git Bash, PowerShell or VS Code terminal.

Internet access for the first image pull.

5. Procedure

Start Docker Desktop from the Start menu. Wait until it reports that the engine is running.

Open Git Bash and run `docker --version`. Then run `docker info` to check that the client can communicate with the engine.

Run `docker images` to list images already stored locally.

Download the Nginx image using `docker pull nginx:alpine`. Wait for all layers to download.

Create a container without starting it using `docker create --name webdemo nginx:alpine`.

Run `docker ps -a`. The new container should appear with a Created or Exited status depending on timing.

Start the container using `docker start webdemo`.

Run `docker ps`. The container should now be listed as running.

Run `docker logs webdemo`. Nginx logs may initially be brief; a request to the server can generate access-log output.

Stop the container using `docker stop webdemo`. Confirm it is no longer shown by `docker ps`, but still appears in `docker ps -a`.

Start it again if the exam asks for a restart demonstration. Finally remove it using `docker rm -f webdemo`.

After the container has been removed, remove the image using `docker rmi nginx:alpine` if image cleanup is required.

6. Commands / Configuration

docker --version
docker info
docker images
docker pull nginx:alpine

docker create --name webdemo nginx:alpine
docker ps -a
docker start webdemo
docker ps
docker logs webdemo

docker stop webdemo
docker ps -a
docker start webdemo
docker rm -f webdemo

docker images
docker rmi nginx:alpine

7. Explanation of Important Commands / Fields

Command / Field

Purpose

docker --version

Prints the installed Docker CLI version.

docker info

Displays engine information and verifies client-to-daemon communication.

docker images

Lists locally available images.

docker pull

Downloads an image from a registry.

docker create

Creates a container without starting it.

docker start

Starts an existing stopped container.

docker ps

Lists running containers.

docker ps -a

Lists all containers, including stopped ones.

docker logs

Displays the container's standard output and standard error.

docker stop

Requests a graceful stop of a running container.

docker rm -f

Force-removes a container, stopping it first if required.

docker rmi

Removes an image reference when no remaining container depends on it.

8. Expected Output and Verification

`docker images` should list `nginx` with the `alpine` tag after pulling.

`docker ps` should list `webdemo` while it is running. `docker ps -a` should still list it after it has stopped.

After `docker rm -f webdemo`, the container should no longer appear in `docker ps -a`. After image removal, `nginx:alpine` should no longer appear in `docker images` unless another tag/reference remains.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Cannot connect to Docker daemon

Start Docker Desktop and wait for the engine to become ready. Then retry `docker info`.

Container name already in use

Run `docker ps -a` and remove the old container, or choose a different name.

Image is being used by a container

Remove the container first, then retry `docker rmi`.

Image pull fails

Check internet access, registry availability and Docker Desktop network settings.

Container exits immediately

Some images run a foreground process; check `docker ps -a` and `docker logs <name>` to diagnose.

10. What to Write / Show in Practical Record

Aim and objectives.

Docker version and engine check.

Image list after pull.

Container state before and after start/stop.

Container and image cleanup result.

Viva Questions and Answers

Q. What is Docker?

Answer: Docker is a platform for packaging and running applications in containers.

Q. What is an image?

Answer: A read-only template used to create containers.

Q. What is a container?

Answer: A runnable instance of an image.

Q. What is the difference between docker create and docker run?

Answer: create creates but does not start a container; run creates and starts it.

Q. What does docker ps show?

Answer: Running containers; use docker ps -a to include stopped containers.

Q. What is the difference between stop and rm?

Answer: stop stops a container but keeps it; rm deletes the container.

Q. What is Docker Hub?

Answer: A public container image registry where images can be stored and downloaded.

Q. Can a stopped container be started again?

Answer: Yes, unless it has been removed.


DevOps Expanded Practical Handbook  |  Page 

SET-B – Q2: Create a Kubernetes Service to expose an application

SET-B Q2  |  Difficulty: Medium

1. Aim

To deploy a sample web application and expose its Pods using a Kubernetes Service.

2. Objectives

Understand Pods, Deployments, labels and Services.

Create an Nginx Deployment with replicas.

Expose the Deployment through a Service.

Inspect endpoints and access the application.

3. Theory

Kubernetes is a container orchestration platform that manages containerized applications across a cluster. A cluster contains a control plane and worker nodes.

A Pod is the smallest deployable Kubernetes unit. A Deployment manages ReplicaSets and maintains the desired number of Pod replicas.

A Service provides a stable virtual IP and DNS name for a group of Pods selected by labels. This is important because Pod IP addresses can change when Pods are recreated.

ClusterIP exposes a Service inside the cluster. NodePort exposes it on a port on each node. LoadBalancer requests an external load balancer where the cluster environment supports one.

4. Requirements / Prerequisites

A Kubernetes cluster such as Minikube or a lab cluster.

kubectl installed and configured to use the correct cluster context.

For Minikube, a supported driver such as Docker Desktop.

5. Procedure

Start the cluster with `minikube start` if using Minikube.

Verify that a node is Ready using `kubectl get nodes`.

Create an Nginx Deployment. A Deployment creates and manages the Pods.

Scale the Deployment to two replicas so that more than one Pod can receive traffic.

Expose the Deployment as a NodePort Service on port 80.

Inspect Pods, labels, Service and endpoints. The Service selector must match the labels on the Pods.

For Minikube, use `minikube service web --url` to obtain a working local URL. Open it in a browser.

Delete the Service and Deployment after the demonstration.

6. Commands / Configuration

minikube start
kubectl get nodes

kubectl create deployment web --image=nginx:alpine
kubectl scale deployment web --replicas=2
kubectl expose deployment web --type=NodePort --port=80

kubectl get deployments
kubectl get pods --show-labels
kubectl get services
kubectl get endpoints web

# On Minikube, print/open the Service URL
minikube service web --url

# Cleanup
kubectl delete service web
kubectl delete deployment web

7. Explanation of Important Commands / Fields

Command / Field

Purpose

kubectl get nodes

Lists cluster nodes and their readiness.

kubectl create deployment

Creates a Deployment using the specified container image.

kubectl scale

Changes the desired number of Deployment replicas.

kubectl expose

Creates a Service for a Deployment or Pod.

--type=NodePort

Requests a Service exposed through a port on each node.

--port=80

Sets the Service port.

kubectl get endpoints

Shows the backend Pod IPs/ports selected by a Service.

minikube service

Provides a URL or opens the Service using the Minikube environment.

8. Expected Output and Verification

The Deployment should show two desired and available replicas after they become Ready.

`kubectl get services` should show a Service named web with type NodePort.

`kubectl get endpoints web` should list the IPs of the ready backend Pods. Opening the Minikube URL should show the Nginx welcome page.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Pods are Pending

Check `kubectl describe pod <pod-name>` and cluster capacity/events.

ImagePullBackOff

Check the image name, tag and network access to the registry.

Service has no endpoints

Check Pod labels with `kubectl get pods --show-labels` and compare them with the Service selector.

Minikube URL is not reachable

Check `minikube status`, Service type and driver. Use the URL printed by `minikube service web --url` rather than guessing.

kubectl cannot connect

Check the active context with `kubectl config current-context` and verify that the cluster is running.

10. What to Write / Show in Practical Record

Aim and objectives.

Deployment and Pod list.

Service details and endpoint list.

Browser result or Minikube URL.

Viva Questions and Answers

Q. What is a Kubernetes Service?

Answer: A resource that provides a stable network endpoint for a set of Pods.

Q. What is ClusterIP?

Answer: The default Service type; it exposes a Service inside the cluster.

Q. What is NodePort?

Answer: A Service type that exposes a port on each cluster node.

Q. What is LoadBalancer?

Answer: A Service type that requests an external load balancer from a supported environment.

Q. What is a label selector?

Answer: A rule used by a Service or controller to identify matching Pods.

Q. Why are Services useful?

Answer: They provide a stable endpoint even when individual Pod IPs change.

Q. What is an endpoint?

Answer: A backend address and port associated with a Service.

Q. What does a Deployment manage?

Answer: It manages ReplicaSets and maintains the desired Pod replicas.


DevOps Expanded Practical Handbook  |  Page 

SET-C – Q1 and SET-T – Q1: Create branches, merge and resolve merge conflicts

SET-C Q1 / SET-T Q1  |  Difficulty: Medium

1. Aim

To create Git branches, make separate changes, merge branches and resolve a deliberate merge conflict.

2. Objectives

Create and switch between branches.

Commit changes on separate branches.

Merge one branch into another.

Resolve a conflict and complete the merge.

3. Theory

A branch is a movable reference to a commit and represents an independent line of development. Branches allow developers to work on features without immediately changing the main development line.

A merge combines the histories of two branches. If Git can determine how to combine changes, it performs the merge automatically.

A merge conflict occurs when Git cannot automatically combine changes, commonly because the same line or nearby lines were changed differently on two branches. Git marks the conflicting sections in the file and pauses the merge until the user resolves them.

4. Requirements / Prerequisites

Git installed and configured.

A new practice repository; do not use an important production repository for the deliberate conflict exercise.

VS Code or another text editor.

5. Procedure

Create a new folder named MergePractice and initialize a repository.

Create settings.txt with one line such as `colour=blue`. Stage and commit it as the initial version.

Create a feature branch using `git switch -c feature`. Change the same line to `colour=green`, stage and commit the change.

Switch back to main. If your initial branch is named master, use master instead. Change the same line to `colour=red`, stage and commit the change.

Run `git merge feature`. Git should report a conflict because both branches changed the same line differently.

Open settings.txt in VS Code. You will see conflict markers: `<<<<<<<`, `=======` and `>>>>>>>`. Decide which final content to keep. For example, keep `colour=green` or write a new agreed value.

Delete all conflict marker lines, save the file, and run `git status` to see that the file is unmerged until staged.

Run `git add settings.txt` to mark the conflict resolved.

Run `git commit -m "Resolve merge conflict"` if Git requests a merge commit.

Run `git log --oneline --graph --all` to view the merged history.

6. Commands / Configuration

mkdir MergePractice
cd MergePractice
git init
echo "colour=blue" > settings.txt
git add settings.txt
git commit -m "Initial commit"

git switch -c feature
echo "colour=green" > settings.txt
git add settings.txt
git commit -m "Change colour on feature"

git switch main
echo "colour=red" > settings.txt
git add settings.txt
git commit -m "Change colour on main"

git merge feature
# Expected: CONFLICT in settings.txt

# Edit settings.txt in VS Code:
# Keep the final content you want and delete all conflict markers.
git add settings.txt
git commit -m "Resolve merge conflict"
git log --oneline --graph --all

7. Explanation of Important Commands / Fields

Command / Field

Purpose

git branch

Lists local branches; the current branch is marked with an asterisk.

git switch -c feature

Creates a new branch and switches to it.

git switch main

Switches to the main branch; use the actual branch name shown by git branch.

git merge feature

Merges the feature branch into the currently checked-out branch.

<<<<<<< / ======= / >>>>>>>

Conflict markers showing the competing versions.

git add

Stages the resolved file, telling Git the conflict is resolved.

git commit

Completes the merge if a merge commit is required.

git log --oneline --graph --all

Shows compact history with branch/merge structure.

8. Expected Output and Verification

Before merging, the two branches each contain a different committed value for the same line.

`git merge feature` should report a conflict in settings.txt. This is intentional and demonstrates conflict resolution.

After editing and staging, `git status` should no longer report an unmerged path. The merge commit should be visible in the graph history.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

git switch main fails

Check `git branch`; the default branch may be named master. Switch to the actual name.

No conflict appears

Ensure both branches changed the same line and each change was committed before merging.

Conflict markers remain

Remove every marker line, save the file and stage it again.

Git says there is nothing to commit

Check `git status`; the conflict may already have been resolved and committed.

Cannot switch branches due to local changes

Commit or safely stash the changes before switching.

10. What to Write / Show in Practical Record

Aim and objectives.

Branch names and commit sequence.

Conflict output and edited final file.

Final merge graph and conclusion.

Viva Questions and Answers

Q. What is a branch?

Answer: A separate line of development represented by a movable reference to a commit.

Q. Why use branches?

Answer: To develop features or fixes independently without immediately changing the main branch.

Q. What is merging?

Answer: Combining changes from one branch into another.

Q. What is a merge conflict?

Answer: A condition where Git cannot automatically decide how to combine changes.

Q. What do conflict markers indicate?

Answer: They show the conflicting versions from the current and incoming branches.

Q. How do you resolve a conflict?

Answer: Edit the file, remove markers, save it, stage it and complete the merge.

Q. What does git switch -c do?

Answer: Creates a branch and switches to it.

Q. How do you see all branches?

Answer: Use `git branch` for local branches or `git branch -a` for local and remote-tracking branches.


DevOps Expanded Practical Handbook  |  Page 

SET-C – Q2: Write a basic Dockerfile for a simple application

SET-C Q2  |  Difficulty: Very Easy

1. Aim

To create a Dockerfile for a simple Python application, build an image and run a container from it.

2. Objectives

Create a simple Python source file.

Write a Dockerfile using basic instructions.

Build an image from the Dockerfile.

Run the image and verify the application output.

3. Theory

A Dockerfile is a plain text file containing instructions used by Docker to build an image. The Docker build process reads the Dockerfile and the build context, then creates an image from the instructions.

`FROM` selects a base image. `WORKDIR` sets the working directory inside the image. `COPY` copies files from the build context into the image. `CMD` defines the default command that runs when a container starts.

The build context is the set of files made available to the Docker build. Running the build command from the directory containing the Dockerfile and app.py makes those files available.

4. Requirements / Prerequisites

Docker Desktop installed and running.

Git Bash and VS Code.

Internet connection for the first download of python:3.12.

5. Procedure

Create a directory named DockerPractical and enter it.

Create a file named app.py containing `print("Hello from Docker")`. This can be done in VS Code or with an echo command.

Open the folder in VS Code using `code .`.

In Explorer, select New File and name the file exactly `Dockerfile`. Do not add `.txt` or another extension.

Enter the Dockerfile instructions shown below and save using Ctrl+S.

Return to Git Bash. Confirm that the current directory contains both app.py and Dockerfile using `ls`.

Build the image using `docker build -t myapp .`. The dot means the current directory is the build context.

Run the image using `docker run --name myapp-container myapp`.

Observe the printed application output. Since the Python program finishes, the container exits after printing.

Check the container with `docker ps -a`, then remove it using `docker rm myapp-container`.

6. Commands / Configuration

# Create the project
mkdir DockerPractical
cd DockerPractical
echo 'print("Hello from Docker")' > app.py
code .

# Create and save a file named Dockerfile in VS Code.
# Then return to Git Bash:
ls
docker build -t myapp .
docker images
docker run --name myapp-container myapp
docker ps -a
docker rm myapp-container

7. Explanation of Important Commands / Fields

Command / Field

Purpose

FROM python:3.12

Uses the Python 3.12 base image.

WORKDIR /app

Creates/sets /app as the working directory for following instructions.

COPY app.py .

Copies app.py from the build context into the current working directory in the image.

CMD ["python", "app.py"]

Runs the Python application when a container starts.

docker build -t myapp .

Builds an image named myapp from the current directory.

docker run

Creates and starts a container from an image.

docker ps -a

Shows the container even after the short Python program exits.

8. Expected Output and Verification

During the build, Docker downloads the Python base image if it is not already available, then executes the Dockerfile instructions.

`docker images` should list the image named myapp.

`docker run` should print `Hello from Docker`. The container will normally have an Exited status because the Python script ends immediately.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Dockerfile.txt created accidentally

Rename the file to exactly `Dockerfile`. Enable file extensions in Explorer to verify.

COPY failed

Run docker build from the folder containing app.py and Dockerfile. Check spelling and capitalization.

Cannot connect to daemon

Start Docker Desktop and wait for it to finish starting.

Build context too large

Keep only necessary project files in the folder and consider a .dockerignore file.

Container name already exists

Remove the old container with `docker rm myapp-container` or choose another name.

10. What to Write / Show in Practical Record

Aim and objectives.

app.py and Dockerfile contents.

docker build output and image list.

docker run output and container status.

Viva Questions and Answers

Q. What is a Dockerfile?

Answer: A text file containing instructions to build a Docker image.

Q. What does FROM do?

Answer: Selects the base image for the build.

Q. What does WORKDIR do?

Answer: Sets the working directory for subsequent Dockerfile instructions.

Q. What does COPY do?

Answer: Copies files from the build context into the image.

Q. What is CMD?

Answer: It defines the default command to run when a container starts.

Q. Difference between RUN and CMD?

Answer: RUN executes a command during image build; CMD defines the default runtime command.

Q. What is a build context?

Answer: The set of files and directories sent to the Docker builder.

Q. Why did the container exit after printing?

Answer: The Python script completed, so there was no foreground process left running.


DevOps Expanded Practical Handbook  |  Page 

SET-D – Q1: Analyze load distribution and demonstrate basic auto-scaling concepts

SET-D Q1  |  Difficulty: Medium–Hard

1. Aim

To demonstrate how a Kubernetes Service distributes traffic among application replicas and how the replica count can be scaled.

2. Objectives

Explain load balancing and horizontal scaling.

Deploy an application with multiple replicas.

Inspect Service endpoints and Pod distribution.

Scale replicas up and down and observe the change.

Distinguish manual scaling from metrics-based auto-scaling.

3. Theory

Load balancing distributes incoming network requests across multiple healthy application instances. It improves availability and can help handle increased traffic.

Horizontal scaling changes the number of application instances (replicas). Scaling out increases replicas; scaling in decreases them. Vertical scaling changes the resources allocated to an instance.

In Kubernetes, a Deployment maintains a desired number of Pods. A Service selects matching Pods and provides a stable endpoint. The Service routes traffic to available endpoints.

`kubectl scale` demonstrates manual scaling. It is not automatic scaling. Kubernetes Horizontal Pod Autoscaler (HPA) can adjust replica counts using metrics such as CPU utilization, but it requires metrics support and suitable resource requests.

4. Requirements / Prerequisites

Kubernetes cluster and kubectl.

Minikube or an instructor-provided cluster.

A terminal and permission to create Deployments and Services.

5. Procedure

Start Minikube if it is the local cluster. Check that the node is Ready.

Create an nginx Deployment named webscale.

Scale it to two replicas and wait for Pods to become Ready.

Expose the Deployment through a Service. The Service selector should match the Deployment's Pod labels.

Inspect Pods and endpoints to see which replicas are selected by the Service.

Scale the Deployment to four replicas. Watch the Pod list until four replicas are Ready.

Inspect the endpoints again. The Service remains the stable access point while the set of backend Pods changes.

Scale back to two replicas and verify that the desired count is restored.

Delete the Service and Deployment after the exercise.

6. Commands / Configuration

minikube start
kubectl get nodes

kubectl create deployment webscale --image=nginx:alpine
kubectl scale deployment webscale --replicas=2
kubectl expose deployment webscale --type=NodePort --port=80

kubectl get deployment webscale
kubectl get pods -o wide --show-labels
kubectl get service webscale
kubectl get endpoints webscale

# Scale out manually
kubectl scale deployment webscale --replicas=4
kubectl get pods -w
kubectl get endpoints webscale

# Scale in manually
kubectl scale deployment webscale --replicas=2
kubectl get deployment webscale

# Cleanup
kubectl delete service webscale
kubectl delete deployment webscale

7. Explanation of Important Commands / Fields

Command / Field

Purpose

kubectl scale --replicas=2

Sets the desired replica count to two.

kubectl get pods -w

Watches Pod changes continuously until interrupted with Ctrl+C.

kubectl get endpoints

Displays the backend Pod addresses associated with the Service.

Service selector

Matches Pod labels so traffic is sent to the intended application Pods.

HPA

Horizontal Pod Autoscaler adjusts replicas based on configured metrics when metrics support is available.

8. Expected Output and Verification

Initially the Deployment should show two desired replicas. Once scaled, it should show four desired replicas and eventually four available replicas.

The Service endpoint list should include the ready backend Pod addresses. After scaling in, the desired replica count returns to two.

This exercise demonstrates manual scaling and load-balancer backend selection. It does not by itself prove CPU-driven automatic scaling.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

New Pods remain Pending

Inspect `kubectl describe pod`; check node capacity, scheduling events and resource requests.

Service endpoints are empty

Check Pod labels and the Service selector. Ensure Pods are Ready.

Only some Pods are Ready

Inspect logs and events for the non-ready Pods.

The practical asks for actual auto-scaling

Explain that `kubectl scale` is manual. Configure HPA only if metrics-server and resource requests are available in the lab.

Minikube is unavailable

Use the lab cluster or ask the instructor which cluster context to use.

10. What to Write / Show in Practical Record

Initial and final replica counts.

Pod and endpoint output before and after scaling.

Explain why the demonstration is manual scaling unless HPA is configured.

Viva Questions and Answers

Q. What is load balancing?

Answer: Distributing incoming traffic across multiple application instances.

Q. What is horizontal scaling?

Answer: Increasing or decreasing the number of replicas.

Q. What is vertical scaling?

Answer: Increasing or decreasing CPU/memory resources assigned to an instance.

Q. What is a replica?

Answer: An additional instance of an application Pod.

Q. What does a Deployment do?

Answer: Maintains the desired number of Pod replicas through ReplicaSets.

Q. What does a Service do?

Answer: Provides a stable endpoint and routes traffic to matching Pods.

Q. What is HPA?

Answer: Horizontal Pod Autoscaler adjusts replicas based on metrics.

Q. Is kubectl scale automatic?

Answer: No. It changes replicas manually; HPA provides metrics-based automatic scaling.


DevOps Expanded Practical Handbook  |  Page 

SET-D – Q2: Install Jenkins, create a Freestyle Job, integrate Git and trigger manually

SET-D Q2  |  Difficulty: Medium

1. Aim

To access or install Jenkins, create a Freestyle job, connect it to a Git repository and start a build manually.

2. Objectives

Understand Jenkins and Freestyle projects.

Open a working Jenkins instance.

Configure Git as the source-code repository.

Add a simple build step and trigger the job manually.

Inspect build history and console output.

3. Theory

Jenkins is an automation server used to automate software development tasks such as build, test and deployment.

A Freestyle project is a Jenkins job configured through the web interface. It can define source-code management, build triggers, build steps and post-build actions.

Source Code Management (SCM) tells Jenkins where to obtain the source code. A Git repository URL is used for checkout. If the repository is private, Jenkins must use an appropriately stored credential.

A manual build is started by a user selecting Build Now. Console Output provides the detailed log for that build.

4. Requirements / Prerequisites

A Jenkins server provided by the college/lab, or permission to install Jenkins.

A browser and Jenkins login.

A Git repository URL. A public practice repository is simplest.

Git installed on the Jenkins agent that runs the job.

5. Procedure

Prefer the lab-provided Jenkins server if one exists. If local installation is required, install a supported Java version and Jenkins using the official installer/package instructions for the operating system.

Open the Jenkins URL in a browser, complete first-time setup if required, and sign in.

From the dashboard select New Item. Enter a name such as Freestyle-Git-Demo, select Freestyle project and click OK.

Under Source Code Management, select Git and enter the repository URL. If private, add credentials using the Jenkins Credentials system.

Under Build Steps, select the option appropriate to the agent OS: Execute shell on Linux/macOS, or Execute Windows batch command on Windows.

Enter simple commands that print a message and show the Git version. These verify that the build step runs.

Save the job and click Build Now.

Open the build number in Build History and select Console Output.

Verify that checkout (if configured) and the build-step messages are visible, and the result is SUCCESS.

6. Commands / Configuration

# Example commands for Execute shell on a Linux agent
echo "Build started"
git --version
echo "Build completed"

# Windows batch alternative
echo Build started
git --version
echo Build completed

7. Explanation of Important Commands / Fields

Command / Field

Purpose

New Item

Creates a new Jenkins job.

Freestyle project

Creates a job configured through the Jenkins UI.

Source Code Management > Git

Configures the repository Jenkins checks out.

Credentials

Securely stores authentication information used by Jenkins.

Execute shell

Runs shell commands on a Unix-like agent.

Execute Windows batch command

Runs Windows cmd batch commands on a Windows agent.

Build Now

Manually starts a build.

Console Output

Shows detailed build log messages and errors.

8. Expected Output and Verification

The job appears on the Jenkins dashboard and Build History records the run.

Console Output shows the source checkout if configured and the messages `Build started`, the Git version and `Build completed`.

The build should show a blue/green success indicator depending on the Jenkins theme and display SUCCESS.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Git executable not found

Install Git on the Jenkins agent or configure the tool path. A tool installed only on your laptop may not be available to the Jenkins server.

Repository checkout fails

Check the URL, network access, branch and credentials.

Permission denied

Check job permissions and repository access.

Build queued indefinitely

Check that an online agent with an available executor exists.

Shell command fails on Windows

Use the Windows batch build step rather than Execute shell, unless a suitable shell is installed.

10. What to Write / Show in Practical Record

Aim and objectives.

Jenkins job configuration and repository URL (hide credentials).

Build step commands.

Build History and successful Console Output.

Viva Questions and Answers

Q. What is a Freestyle job?

Answer: A Jenkins job configured through the UI using SCM, triggers, build steps and post-build actions.

Q. What is SCM?

Answer: Source Code Management; a system such as Git that tracks project source code.

Q. What is Build Now?

Answer: A UI action that manually starts a job build.

Q. What is Console Output?

Answer: The detailed log generated during a build.

Q. Why connect Jenkins to Git?

Answer: So Jenkins can retrieve source code before building or testing.

Q. What is a Jenkins agent?

Answer: A machine that executes build steps for Jenkins.

Q. Why use credentials instead of putting a password in a script?

Answer: Credentials are stored and managed securely rather than exposed in job text or source code.

Q. What does SUCCESS mean?

Answer: The build completed without a reported failure.


DevOps Expanded Practical Handbook  |  Page 

SET-E – Q1: Configure automatic build triggers on code commit and analyze build results

SET-E Q1  |  Difficulty: Medium

1. Aim

To configure Jenkins so that a code commit can automatically trigger a build and to inspect the resulting build logs.

2. Objectives

Understand Continuous Integration and build triggers.

Connect a Jenkins job to a Git repository.

Configure a webhook or Poll SCM trigger.

Push a commit and verify the automatic build.

Analyze the result in Console Output.

3. Theory

Continuous Integration (CI) is the practice of integrating code changes frequently and validating them through automated builds and tests.

A build trigger is an event or schedule that causes Jenkins to start a job. A webhook is a notification sent by the source-code hosting service when an event such as a push occurs. Jenkins can also poll a repository periodically to check whether new commits exist.

Webhook delivery is event-driven and usually starts a build soon after a push. Poll SCM is a fallback when webhook delivery is unavailable, but it introduces a delay based on the polling schedule.

For a webhook to work, the Git hosting service must be able to reach the Jenkins webhook endpoint. A Jenkins instance available only on localhost is not automatically reachable from the internet.

4. Requirements / Prerequisites

Jenkins job configured to check out a Git repository.

Permission to configure the Jenkins job.

Permission to configure a webhook on the Git host if webhook mode is used.

A Jenkins URL reachable from the Git hosting provider for webhook mode.

5. Procedure

Open the Jenkins job configuration and confirm that Source Code Management is configured for the correct repository and branch.

Under Build Triggers, choose the webhook trigger supported by the installed plugin (for example, GitHub hook trigger for GITScM polling) or choose Poll SCM.

For Poll SCM, enter a schedule such as `H/5 * * * *` to check approximately every five minutes. The H symbol spreads jobs across a time range.

For webhook mode, configure the repository webhook using the endpoint and event type specified by the installed Jenkins integration/plugin. Ensure that Jenkins is reachable from the Git hosting provider.

Save the Jenkins job.

In the local Git repository, create or edit a small file, stage it, commit it and push it to the branch Jenkins monitors.

For webhook mode, inspect delivery status at the Git hosting provider. For Poll SCM, wait for the next polling check.

Open Jenkins Build History and confirm that a new build started without clicking Build Now.

Open Console Output and inspect the checked-out revision and final build result.

6. Commands / Configuration

# Example commit and push from your local repository
echo "Automatic trigger test" >> trigger-test.txt
git add trigger-test.txt
git commit -m "Test automatic Jenkins trigger"
git push

# Example Poll SCM schedule entered in Jenkins UI
H/5 * * * *

7. Explanation of Important Commands / Fields

Command / Field

Purpose

Build Triggers

Controls events or schedules that start a Jenkins job.

Webhook

An HTTP request sent by the Git hosting service when a configured repository event occurs.

Poll SCM

A Jenkins schedule that checks the repository for new changes.

H/5 * * * *

A Jenkins cron-style schedule that checks at roughly five-minute intervals, with hashed minute distribution.

git push

Sends local commits to the configured remote repository.

Build History

Lists builds and their results.

Console Output

Shows the actions and messages produced by a particular build.

8. Expected Output and Verification

After the commit is pushed, a webhook-configured job should start after the notification is received. A Poll SCM job should start after the next applicable poll detects the new revision.

Build History should contain a new build entry. Console Output should show the commit/revision that Jenkins checked out and the build result.

If the job does not trigger, check the webhook delivery record or Poll SCM schedule and branch configuration.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

No webhook build occurs

Check that the Jenkins URL is reachable from the Git host, the correct webhook endpoint is configured and the push event is enabled.

Jenkins is only on localhost

A remote Git host cannot normally reach localhost on your laptop. Use the lab's approved reachable Jenkins endpoint.

Poll SCM has not run yet

Wait for the configured interval and check the job trigger setting.

Commit was not pushed

A local commit alone does not update the remote repository. Run git push.

Wrong branch monitored

Confirm that Jenkins is configured to build the branch receiving the commit.

10. What to Write / Show in Practical Record

Trigger type and schedule.

Repository webhook configuration with secrets hidden, if applicable.

Commit and push commands.

Build History and Console Output for the automatically triggered run.

Viva Questions and Answers

Q. What is CI?

Answer: Continuous Integration is frequent integration of changes with automated validation.

Q. What is a build trigger?

Answer: An event or schedule that starts a Jenkins build.

Q. What is a webhook?

Answer: An HTTP notification sent when a configured event occurs in another service.

Q. What is Poll SCM?

Answer: A Jenkins feature that periodically checks the repository for changes.

Q. Difference between webhook and Poll SCM?

Answer: Webhook pushes an event to Jenkins; Poll SCM makes Jenkins check on a schedule.

Q. Why does Jenkins need a reachable URL for a webhook?

Answer: The Git hosting service must be able to send the event to Jenkins.

Q. What does git push do?

Answer: Uploads local commits to the remote repository.

Q. Where do you analyze a triggered build?

Answer: Build History and the build's Console Output.


DevOps Expanded Practical Handbook  |  Page 

SET-E – Q2: Deploy an application to a Kubernetes cluster or Cloud VM

SET-E Q2  |  Difficulty: Medium–Hard

1. Aim

To deploy a basic web application to a Kubernetes cluster or a cloud virtual machine and verify that it is accessible.

2. Objectives

Understand deployment targets and application exposure.

Deploy an application to Kubernetes or a cloud VM.

Verify that the application is running and reachable.

Inspect logs and clean up resources.

3. Theory

Deployment is the process of releasing an application into an environment where users or other services can access it.

In Kubernetes, a Deployment manages Pods and a Service provides a stable endpoint. A local Minikube cluster can expose an application using NodePort or a Minikube service URL. In a cloud environment, a LoadBalancer Service may be available depending on the cluster provider.

A cloud virtual machine is a virtual server with CPU, memory, storage and a network interface. A container can run on the VM. Cloud firewall rules or security groups control which network traffic can reach it.

Cloud resources may incur charges. Use the instructor-approved account, region and resource size, and delete or stop the resources after the exercise.

4. Requirements / Prerequisites

Choose the Kubernetes route or VM route based on the exam question and lab facilities.

Kubernetes route: cluster access and kubectl.

VM route: approved cloud account, VM permission, SSH key and provider console access.

A basic web server such as Nginx.

5. Procedure

Kubernetes route: check cluster access with `kubectl get nodes`.

Create an Nginx Deployment and expose it using a Service. Use NodePort for Minikube or the Service type supported by the lab cluster.

Check Pods and Service status. For Minikube, obtain the URL using `minikube service <service-name> --url` and open it in a browser.

VM route: create a Linux VM using the provider and configuration assigned by the instructor.

Configure the network rule to allow SSH only from the approved source and HTTP port 80 if required. Avoid opening administrative access broadly.

Connect to the VM using the provided SSH key and approved username.

Install Docker using the supported instructions for that VM operating system, or use a preconfigured VM image.

Run an Nginx container with host port 80 mapped to container port 80.

Open the VM public IP in a browser and verify the Nginx welcome page.

Inspect container logs and remove the container. Delete lab cloud resources when finished.

6. Commands / Configuration

# Kubernetes route
kubectl create deployment deploy-demo --image=nginx:alpine
kubectl expose deployment deploy-demo --type=NodePort --port=80
kubectl get deployments
kubectl get pods
kubectl get services
# If using Minikube:
minikube service deploy-demo --url

# VM route: run these only after logging into the approved Linux VM
docker run -d --name web -p 80:80 nginx:alpine
docker ps
docker logs web
# Cleanup on VM
docker rm -f web

7. Explanation of Important Commands / Fields

Command / Field

Purpose

kubectl create deployment

Creates a Deployment that manages Pods running the chosen image.

kubectl expose

Creates a Service to expose the Deployment.

minikube service

Provides an access URL for a Service in Minikube.

docker run -d

Runs a container in detached/background mode.

-p 80:80

Maps VM host port 80 to container port 80.

Security group / firewall

Controls allowed network traffic to the VM or service.

8. Expected Output and Verification

Kubernetes: the Deployment should have available replicas and the Service should have an accessible endpoint. The browser should show the Nginx page.

VM: `docker ps` should show the Nginx container with port 80 published. Visiting `http://<VM-public-IP>` should show the Nginx welcome page if the firewall permits HTTP.

Logs should be available using `kubectl logs` for Kubernetes Pods or `docker logs` for the VM container.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Kubernetes Pod not Ready

Run `kubectl describe pod` and `kubectl logs` to inspect image, events and application startup.

Service cannot be reached

Check Service type, endpoints, cluster driver and the URL returned by Minikube.

VM public IP not reachable

Check VM state, public IP, application container and inbound firewall/security-group rule.

SSH connection fails

Check username, key file permissions, public IP and allowed SSH source range.

Unexpected cloud charges

Stop/delete the VM, disks, IPs, load balancers and other billable resources after the exercise.

10. What to Write / Show in Practical Record

State which route was performed (Kubernetes or VM).

Deployment commands and resource status.

Browser verification.

Log output and cleanup confirmation.

Viva Questions and Answers

Q. What is deployment?

Answer: Releasing and running an application in a target environment.

Q. What is a cloud VM?

Answer: A virtual computer hosted by a cloud provider.

Q. What is a security group?

Answer: A virtual firewall controlling allowed network traffic to cloud resources.

Q. What is a Kubernetes Deployment?

Answer: A controller that manages ReplicaSets and maintains the desired Pod replicas.

Q. Why expose an application?

Answer: To make it reachable by the intended users or services.

Q. What is a public IP?

Answer: An IP address that can be routed to from outside the private network, subject to firewall rules.

Q. Why inspect logs?

Answer: Logs help verify startup and diagnose runtime problems.

Q. Why clean up cloud resources?

Answer: To avoid unnecessary resource usage and possible charges.


DevOps Expanded Practical Handbook  |  Page 

SET-P – Q1: Install Maven/Gradle and understand build lifecycle phases

SET-P Q1  |  Difficulty: Easy–Medium

1. Aim

To install a Java build tool, verify the installation and execute common build lifecycle phases.

2. Objectives

Verify a Java Development Kit installation.

Install and verify Maven or Gradle.

Understand the major build phases/tasks.

Run a build and locate the generated artifact.

3. Theory

Maven and Gradle are build automation tools commonly used in Java projects. They automate compiling, testing, packaging and dependency management.

Maven uses a Project Object Model file named `pom.xml`. Its default lifecycle includes phases such as validate, compile, test, package, verify, install and deploy. Invoking a later phase runs the earlier phases in that lifecycle.

Gradle uses a task graph rather than Maven's fixed lifecycle phases. Common tasks include clean, compileJava, test, jar, assemble and build. Gradle projects use build.gradle or build.gradle.kts.

A JDK is required to compile Java source code. The build tool also needs network access to download dependencies unless they are already cached.

4. Requirements / Prerequisites

A supported JDK installed.

Maven or Gradle installed, or available through the lab environment.

A sample project containing pom.xml or build.gradle/build.gradle.kts.

Internet access for first-time dependency downloads.

5. Procedure

Open a terminal and verify Java using `java -version`. If Java is missing, install the JDK version required by the lab.

Install Apache Maven using the official installation instructions. Add Maven's bin directory to PATH, and configure JAVA_HOME to the JDK if needed.

Open a new terminal and run `mvn -version`. Confirm that Maven and Java versions appear.

Open a Maven project folder containing pom.xml. If no project is provided, create or obtain a simple sample Maven project from the instructor.

Run `mvn clean` to remove prior generated output.

Run `mvn compile` to compile the source code.

Run `mvn test` to execute unit tests.

Run `mvn package` to package the compiled application, commonly into a JAR under target/.

Optionally run `mvn install` to place the artifact in the local Maven repository.

For Gradle, install Gradle or use the project's Gradle Wrapper. Run `gradle -version` and `gradle tasks`, then `gradle clean test build` in a Gradle project.

6. Commands / Configuration

java -version
mvn -version

# Run inside the directory containing pom.xml
mvn clean
mvn validate
mvn compile
mvn test
mvn package
mvn install

# Gradle alternative: run inside the directory containing build.gradle
gradle -version
gradle tasks
gradle clean test build

# Prefer the project wrapper when supplied:
./gradlew clean test build
# Windows wrapper:
gradlew.bat clean test build

7. Explanation of Important Commands / Fields

Command / Field

Purpose

JAVA_HOME

Environment variable that should point to the JDK installation directory when required by the tool.

PATH

Environment variable used by the operating system to find executable commands.

pom.xml

Maven project configuration file containing project details, dependencies and plugins.

clean

Removes generated build output from a previous build.

compile

Compiles main source code.

test

Runs the project's tests.

package

Packages compiled code into an artifact such as a JAR.

install

Installs the built artifact into the local Maven repository.

Gradle Wrapper

Project scripts that use the Gradle version specified by the project.

8. Expected Output and Verification

`java -version` and `mvn -version` should print version information.

Maven commands should finish with BUILD SUCCESS when the project is valid and dependencies are available.

After `mvn package`, inspect the `target` folder for the generated artifact. Gradle commonly writes build output under `build/`.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

mvn is not recognized

Add Maven's bin directory to PATH and reopen the terminal.

JAVA_HOME is not defined or incorrect

Set JAVA_HOME to the JDK installation directory, not the bin subfolder.

Compilation fails

Check Java source errors and whether the project requires a different JDK version.

Dependency download fails

Check internet/proxy settings and dependency repository access.

Maven command run in wrong directory

Change to the project directory containing pom.xml.

10. What to Write / Show in Practical Record

Java and Maven/Gradle version output.

List of lifecycle phases/tasks.

Build command output.

Location/name of generated artifact.

Viva Questions and Answers

Q. What is Maven?

Answer: A Java build automation and dependency management tool.

Q. What is Gradle?

Answer: A build automation tool that uses a task-based build system.

Q. What is pom.xml?

Answer: Maven's Project Object Model configuration file.

Q. Name common Maven phases.

Answer: validate, compile, test, package, verify, install and deploy.

Q. What does mvn clean do?

Answer: Removes generated build output, normally the target directory.

Q. What does mvn test do?

Answer: Runs the project's tests after required earlier lifecycle phases.

Q. What is the difference between package and install?

Answer: package creates the distributable artifact; install also places it in the local Maven repository.

Q. What is the Gradle Wrapper?

Answer: A project-provided script that downloads or uses the specified Gradle version.


DevOps Expanded Practical Handbook  |  Page 

SET-P – Q2 and SET-R – Q2: Deploy a basic Kubernetes Pod using YAML configuration files

SET-P Q2 / SET-R Q2  |  Difficulty: Easy

1. Aim

To create a Kubernetes Pod manifest in YAML, apply it to a cluster, inspect the Pod and remove it.

2. Objectives

Understand the purpose of a Pod.

Identify the main fields in a Kubernetes manifest.

Create a Pod using kubectl apply -f.

Verify the Pod status and inspect details/logs.

Delete the Pod after the demonstration.

3. Theory

A Pod is the smallest deployable unit in Kubernetes. It contains one or more containers that share the Pod network and can share mounted storage.

A YAML manifest describes the desired configuration of a Kubernetes resource. A typical manifest contains `apiVersion`, `kind`, `metadata` and `spec`.

`apiVersion` identifies the API group/version, `kind` identifies the resource type, `metadata` contains the name and labels, and `spec` describes the desired Pod configuration.

`kubectl apply -f` creates or updates the resource described in a file. YAML indentation is significant, so spaces must be used consistently.

4. Requirements / Prerequisites

A running Kubernetes cluster such as Minikube or the college lab cluster.

kubectl installed and configured.

VS Code or another text editor.

5. Procedure

Start Minikube if using a local cluster by running `minikube start`.

Check the cluster with `kubectl get nodes`.

Open VS Code and create a folder for the practical.

Create a new file named pod.yaml. Paste the YAML configuration shown below and save it.

In Git Bash, change directory to the folder containing pod.yaml.

Run `kubectl apply -f pod.yaml`.

Run `kubectl get pods` and wait until nginx-pod shows Running and Ready 1/1.

Run `kubectl describe pod nginx-pod` to inspect the image, IP, node, conditions and events.

Run `kubectl logs nginx-pod` to inspect the container's output. Nginx may not print much until it receives requests.

Delete the resource using `kubectl delete -f pod.yaml`.

6. Commands / Configuration

apiVersion: v1
kind: Pod
metadata:
  name: nginx-pod
  labels:
    app: nginx
spec:
  containers:
    - name: nginx
      image: nginx:alpine
      ports:
        - containerPort: 80

# Save the YAML above as pod.yaml, then run:
kubectl apply -f pod.yaml
kubectl get pods
kubectl describe pod nginx-pod
kubectl logs nginx-pod
kubectl delete -f pod.yaml

7. Explanation of Important Commands / Fields

Command / Field

Purpose

apiVersion: v1

Uses the core Kubernetes API version.

kind: Pod

Declares that the resource is a Pod.

metadata.name

Sets the Pod name to nginx-pod.

metadata.labels

Adds labels that can be used by selectors.

spec

Contains the desired Pod specification.

containers

Lists containers in the Pod.

image: nginx:alpine

Specifies the container image.

containerPort: 80

Documents the port the containerized application listens on; it does not by itself publish the Pod externally.

kubectl apply -f

Applies the resource definition from the YAML file.

kubectl describe

Displays detailed resource information and events.

8. Expected Output and Verification

After apply, kubectl reports that the Pod was created or configured.

`kubectl get pods` should eventually show nginx-pod with READY 1/1 and STATUS Running.

`kubectl describe pod nginx-pod` shows container image, state, IP, node and recent events. `kubectl logs` displays container output.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

YAML parsing error

Check spaces and indentation. Do not use tabs. Ensure the filename is pod.yaml.

ImagePullBackOff

Check image spelling, tag and registry/network access.

Pending

Inspect events with kubectl describe; check cluster capacity and scheduling.

kubectl cannot connect

Start the cluster and verify the current context.

Pod already exists

Use `kubectl apply -f pod.yaml` to update or delete the existing Pod before recreating it.

10. What to Write / Show in Practical Record

pod.yaml file contents.

Successful apply output.

Pod status and describe output.

Deletion output.

Viva Questions and Answers

Q. What is a Pod?

Answer: The smallest deployable unit in Kubernetes; it can contain one or more containers.

Q. What is YAML?

Answer: A human-readable data serialization format used for configuration.

Q. What does apiVersion specify?

Answer: The Kubernetes API version for the resource.

Q. What does kind specify?

Answer: The type of Kubernetes resource described by the manifest.

Q. What is metadata?

Answer: Information such as resource name, labels and annotations.

Q. What does spec contain?

Answer: The desired configuration of the resource.

Q. What does kubectl apply -f do?

Answer: Creates or updates resources defined in a file.

Q. Does containerPort expose the Pod to the outside?

Answer: No. It documents the container port; a Service or other networking configuration is used to expose it.


DevOps Expanded Practical Handbook  |  Page 

SET-Q – Q1: Configure a Jenkins job to execute automated Maven/Gradle builds

SET-Q Q1  |  Difficulty: Medium

1. Aim

To configure a Jenkins job that checks out a Java project and runs its Maven or Gradle build automatically when the job is started or triggered.

2. Objectives

Connect Jenkins to a Java project's Git repository.

Ensure the build agent has Java and Maven/Gradle.

Configure a build step for the selected build tool.

Run the job and inspect test/build results.

3. Theory

Jenkins automates project workflows by checking out source code and running build commands on an agent.

Maven projects normally contain pom.xml. Gradle projects normally contain build.gradle or build.gradle.kts. Both tools resolve dependencies, compile code, run tests and package outputs.

A Jenkins agent must have the build tool and compatible JDK available, unless the project uses a wrapper script such as mvnw or gradlew. A wrapper is often preferred because it uses a project-defined tool version.

4. Requirements / Prerequisites

Jenkins server with job creation permission.

Git repository containing a valid Maven or Gradle project.

An agent with a compatible JDK and build tool, or project wrapper.

Repository credentials if private.

5. Procedure

Create a Freestyle job in Jenkins.

Configure Source Code Management as Git and enter the repository URL and branch.

Confirm the Jenkins agent can run Java and the required build tool. Tool installations can be configured in Jenkins Global Tool Configuration depending on the lab setup.

For Maven, add the Maven build step if the Maven integration is available, or use Execute shell/Windows batch to run `mvn clean test package`.

For Gradle, run the project's wrapper: `./gradlew clean test build` on Unix-like agents or `gradlew.bat clean test build` on Windows agents.

Save the job and select Build Now.

Open Console Output. Inspect source checkout, dependency downloads, compilation and test results.

If the job succeeds, optionally configure artifact archiving for the generated JAR file.

6. Commands / Configuration

# Maven command
mvn clean test package

# Gradle wrapper on Linux/macOS
./gradlew clean test build

# Gradle wrapper on Windows
gradlew.bat clean test build

7. Explanation of Important Commands / Fields

Command / Field

Purpose

SCM Git

Checks out source code from the configured repository.

JDK

Provides the Java compiler/runtime needed by the project.

mvn clean test package

Cleans old output, runs tests and packages the Maven project.

./gradlew clean test build

Runs Gradle tasks using the project's specified Gradle version.

Console Output

Shows build commands, test output and error messages.

Archive Artifacts

Stores selected build outputs in Jenkins after a successful or configured build.

8. Expected Output and Verification

The Jenkins job should check out the repository before executing the build command.

A successful Maven build ends with BUILD SUCCESS. A successful Gradle build ends with BUILD SUCCESSFUL.

The project artifact is usually found under target/ for Maven or build/libs/ for a typical Gradle Java project.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

mvn or gradle not found

Configure the tool on the Jenkins agent or use the project's wrapper.

Wrong Java version

Check the project's required JDK and configure Jenkins to use a compatible JDK.

Dependency resolution error

Check network/proxy settings and repository availability.

Test failure

Inspect the first failing test and its stack trace in Console Output.

Wrapper permission error on Linux

Make the wrapper executable if permitted, for example `chmod +x gradlew`, or invoke it through the shell as configured.

10. What to Write / Show in Practical Record

Jenkins job SCM configuration.

Build command used.

Console Output with successful build/test result.

Artifact path if generated.

Viva Questions and Answers

Q. What is an automated build?

Answer: A build performed by a tool such as Jenkins without manually running each step.

Q. What is a dependency?

Answer: A library or component required by a project.

Q. What is Maven package phase?

Answer: It packages the compiled application into a distributable artifact.

Q. What is Gradle Wrapper?

Answer: A script that runs the Gradle version specified by the project.

Q. Why integrate Jenkins with Git?

Answer: To retrieve source code before building and testing.

Q. What is a build agent?

Answer: A machine that executes the job's build steps.

Q. Where are Maven artifacts commonly generated?

Answer: In the target directory.

Q. Where are Gradle JAR outputs commonly generated?

Answer: In the build/libs directory.


DevOps Expanded Practical Handbook  |  Page 

SET-Q – Q2: Inspect Pod logs, describe Pod states and troubleshoot failures

SET-Q Q2  |  Difficulty: Easy

1. Aim

To use kubectl commands to inspect Pod states, read logs, examine events and identify common Kubernetes Pod failures.

2. Objectives

List Pods and inspect their current states.

Describe a Pod and read its events.

Retrieve current and previous container logs.

Recognize common states and failure reasons.

Explain a basic troubleshooting sequence.

3. Theory

Kubernetes reports Pod phases such as Pending, Running, Succeeded, Failed and Unknown. These phases summarize the Pod's lifecycle but do not provide every detail about individual containers.

`kubectl get pods` provides a quick summary. `kubectl describe pod` provides detailed information including container states, conditions, scheduling and events. `kubectl logs` reads a container's standard output and standard error.

Common container waiting reasons include ErrImagePull and ImagePullBackOff. CrashLoopBackOff indicates a container repeatedly exits and is restarted. Pending may indicate scheduling constraints or insufficient resources.

A useful troubleshooting order is: get the Pod status, describe the Pod, inspect events, read logs, check configuration/image/resources, correct the issue and verify again.

4. Requirements / Prerequisites

Kubernetes cluster and kubectl.

A Pod to inspect. If none exists, create the sample Pod below.

Permission to create and delete practice Pods.

5. Procedure

List current Pods with `kubectl get pods`.

If no practice Pod exists, create nginx-pod using the YAML shown below.

Run `kubectl get pods -o wide` to see the node and IP information.

Run `kubectl describe pod nginx-pod`. Read the Conditions, Containers and Events sections.

Run `kubectl logs nginx-pod`. If a Pod has multiple containers, use the `-c` option to select one.

To observe an image-pull error, create a separate practice Pod with a deliberately invalid image tag. Do not change a production workload.

Run get and describe commands on the faulty Pod. Identify the image-pull event and waiting reason.

Delete the faulty Pod after the demonstration. If asked to recover it, correct the image and reapply the manifest.

For a container that restarted, use `kubectl logs <pod-name> --previous` to inspect the previous container instance.

6. Commands / Configuration

kubectl get pods
kubectl get pods -o wide
kubectl describe pod nginx-pod
kubectl logs nginx-pod

# For a multi-container Pod
kubectl logs <pod-name> -c <container-name>

# Previous instance logs after a restart
kubectl logs <pod-name> --previous

# Watch status changes
kubectl get pods -w

# Clean up
kubectl delete pod nginx-pod

7. Explanation of Important Commands / Fields

Command / Field

Purpose

kubectl get pods

Lists Pods and summary status.

kubectl describe pod

Shows detailed state, conditions, container information and events.

kubectl logs

Displays a container's standard output and error.

-c container-name

Selects a particular container in a multi-container Pod.

--previous

Shows logs from the previous terminated container instance when available.

-o wide

Adds node and IP details to the Pod list.

kubectl get pods -w

Watches Pod changes as they happen.

8. Expected Output and Verification

A healthy nginx Pod should become Running and Ready.

`describe` should show the image, container state, Pod IP, node and event history.

A faulty image example should show image-pull-related events and a waiting state such as ErrImagePull or ImagePullBackOff. The exact timing and displayed reason may vary.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

ImagePullBackOff

Check the image repository/tag, registry access and authentication.

CrashLoopBackOff

Read current and previous logs; check startup command, configuration, dependencies and probes.

Pending

Check scheduling events, node availability, resource requests, taints and storage requirements.

CreateContainerConfigError

Check referenced ConfigMaps, Secrets, environment variables and volumes.

No logs displayed

The app may not write to stdout/stderr, or the container may not have started. Inspect describe output and application logging configuration.

10. What to Write / Show in Practical Record

Pod list output.

Describe output and Events section.

Log output.

Failure reason and corrective action.

Viva Questions and Answers

Q. What does kubectl get pods show?

Answer: Pod name, readiness, status, restart count and age.

Q. What does kubectl describe pod show?

Answer: Detailed Pod configuration, container state, conditions and events.

Q. What is CrashLoopBackOff?

Answer: A container repeatedly starts, exits and is restarted with an increasing delay.

Q. What is ImagePullBackOff?

Answer: Kubernetes cannot pull the specified image and is retrying.

Q. How do you view previous logs?

Answer: Use `kubectl logs <pod-name> --previous`.

Q. What does Pending mean?

Answer: The Pod has not yet been scheduled or its containers have not all been set up.

Q. What is a Kubernetes event?

Answer: A recorded cluster/resource occurrence that helps explain scheduling and runtime activity.

Q. What is the first step in troubleshooting?

Answer: Check the Pod status, then describe it and inspect events and logs.


DevOps Expanded Practical Handbook  |  Page 

SET-R – Q1: Inspect container logs, ports, volumes and analyze lifecycle stages

SET-R Q1  |  Difficulty: Easy

1. Aim

To inspect Docker container logs, port mappings, mounted volumes and lifecycle states.

2. Objectives

Run a container with a published host port.

Inspect container logs and port mappings.

Create and inspect a named volume.

Observe container states and clean up resources.

3. Theory

Docker containers can move through states such as created, running, paused, restarting, exited and dead. `docker ps` lists running containers while `docker ps -a` includes stopped containers.

Container logs are the standard output and standard error streams collected by Docker. `docker logs` displays these messages.

Port publishing maps a host port to a container port. The syntax `-p HOST_PORT:CONTAINER_PORT` allows a service inside the container to be reached through the host.

A Docker volume is managed persistent storage. A volume can be mounted into a container so data can survive the removal of that container. A bind mount maps a specific host path into a container.

4. Requirements / Prerequisites

Docker Desktop running.

Git Bash, PowerShell or VS Code terminal.

A browser to test the Nginx service.

5. Procedure

Pull the Nginx Alpine image if it is not already present.

Run a container in detached mode and map host port 8081 to container port 80.

Open `http://localhost:8081` in a browser and confirm that Nginx responds.

Use `docker ps` to inspect the running container.

Use `docker logs` to read the container output. Make a browser request first so that an access log may be generated.

Use `docker port` to display the published port mapping.

Use `docker inspect` to view detailed container configuration, including mounts.

Create a named volume called mydata.

Run a second container mounting mydata at /data. Inspect the mount information using docker inspect and docker volume inspect.

Stop and remove the containers, then remove the volume.

6. Commands / Configuration

docker pull nginx:alpine
docker run -d --name webinspect -p 8081:80 nginx:alpine
docker ps
docker logs webinspect
docker port webinspect
docker inspect webinspect

docker volume create mydata
docker run -d --name volume-demo -v mydata:/data nginx:alpine
docker inspect volume-demo
docker volume inspect mydata
docker volume ls

docker stop webinspect volume-demo
docker ps -a
docker rm webinspect volume-demo
docker volume rm mydata

7. Explanation of Important Commands / Fields

Command / Field

Purpose

-d

Runs the container in detached/background mode.

-p 8081:80

Publishes host port 8081 to container port 80.

docker logs

Shows container standard output and error.

docker port

Shows published port mappings.

docker inspect

Displays detailed configuration and runtime information.

docker volume create

Creates a named volume.

-v mydata:/data

Mounts the named volume mydata at /data inside the container.

docker volume inspect

Shows details about a Docker volume.

docker rm

Removes a stopped container.

docker volume rm

Removes a volume that is not in use.

8. Expected Output and Verification

The Nginx welcome page should open at localhost:8081. `docker ps` shows the port mapping.

`docker logs webinspect` may show an access log after the browser request.

`docker volume ls` should list mydata. `docker inspect volume-demo` should show the volume mounted at /data.

After cleanup, the containers and volume should no longer appear in their respective lists.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Port is already allocated

Choose another host port such as 8082 and update the browser URL.

Browser cannot reach Nginx

Check that the container is running and that `docker ps` shows the expected mapping.

No access log yet

Open the page in a browser or use curl to generate a request.

Volume is in use

Stop and remove containers using the volume before removing it.

Container name conflict

Remove the previous container or use a new name.

10. What to Write / Show in Practical Record

Browser output at localhost:8081.

docker ps, logs and port output.

Volume list/inspect output.

Container lifecycle and cleanup evidence.

Viva Questions and Answers

Q. What are container logs?

Answer: Messages written to standard output and standard error by a container.

Q. What does -p 8081:80 mean?

Answer: Host port 8081 maps to container port 80.

Q. What is a Docker volume?

Answer: Docker-managed persistent storage that can be mounted into containers.

Q. What is a bind mount?

Answer: A mount that maps a specific host filesystem path into a container.

Q. What does docker inspect do?

Answer: Displays detailed low-level information about a Docker object.

Q. What does docker port show?

Answer: Published port mappings for a container.

Q. Why use volumes?

Answer: To persist or share data independently of a container's writable layer.

Q. Name common container states.

Answer: Created, running, paused, restarting, exited and dead.


DevOps Expanded Practical Handbook  |  Page 

SET-S – Q1: Build and tag Docker images and run containers using custom ports

SET-S Q1  |  Difficulty: Easy

1. Aim

To build a Docker image, apply tags and run a container with a custom host-to-container port mapping.

2. Objectives

Create a small web application.

Write a Dockerfile and build an image with a version tag.

Create an additional tag for the same image.

Run a container using a custom host port.

Verify the application from a browser.

3. Theory

An image tag is a human-readable reference to an image version, such as `portdemo:v1`. Tags make it easier to identify releases and choose a version to run.

`docker build -t name:tag .` builds an image and assigns a tag. `docker tag` creates another reference to an existing image; it does not necessarily rebuild the image.

Port mapping uses `-p HOST_PORT:CONTAINER_PORT`. The application inside the container must listen on an address reachable from outside the container, commonly `0.0.0.0`, and on the container port being mapped.

`EXPOSE` documents the intended container port in the image metadata. It does not publish the port to the host by itself.

4. Requirements / Prerequisites

Docker Desktop running.

VS Code and Git Bash.

Python base image can be downloaded from Docker Hub.

Browser for testing.

5. Procedure

Create a folder named PortTagDemo and open it in VS Code.

Create app.py using the Python code below. It starts a basic HTTP server on all container interfaces at port 8000.

Create a file named Dockerfile and enter the Dockerfile below.

Build the image using `docker build -t portdemo:v1 .`.

Add another tag using `docker tag portdemo:v1 portdemo:latest`.

Run `docker images` and observe the two tags.

Run the container in detached mode with host port 8085 mapped to container port 8000.

Open `http://localhost:8085` in a browser. The Python simple HTTP server should display a directory listing or the available app.py file.

Inspect the port mapping and logs, then remove the container.

6. Commands / Configuration

# app.py
from http.server import HTTPServer, SimpleHTTPRequestHandler

server = HTTPServer(("0.0.0.0", 8000), SimpleHTTPRequestHandler)
print("Server running on port 8000")
server.serve_forever()

# Dockerfile
FROM python:3.12
WORKDIR /app
COPY app.py .
EXPOSE 8000
CMD ["python", "app.py"]

# Build, tag and run
docker build -t portdemo:v1 .
docker tag portdemo:v1 portdemo:latest
docker images
docker run -d --name portdemo-container -p 8085:8000 portdemo:v1
docker ps
docker port portdemo-container
docker logs portdemo-container

# Cleanup
docker rm -f portdemo-container

7. Explanation of Important Commands / Fields

Command / Field

Purpose

docker build -t portdemo:v1 .

Builds an image and assigns the portdemo:v1 tag.

docker tag portdemo:v1 portdemo:latest

Adds another tag/reference to the same image ID.

docker images

Lists local images and tags.

-p 8085:8000

Maps host port 8085 to container port 8000.

EXPOSE 8000

Documents the container's intended listening port; it does not publish it.

0.0.0.0

Makes the application listen on all network interfaces inside the container.

docker port

Displays the host-to-container port mapping.

8. Expected Output and Verification

`docker images` should show portdemo with v1 and latest tags. The IMAGE ID should be the same for both tags.

`docker ps` should show port 8085 mapped to container port 8000.

Opening localhost:8085 should show the Python HTTP server response. The server should remain running until the container is stopped.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Connection refused

Check that the container is running, app listens on 0.0.0.0:8000 and the mapping is correct.

Host port already allocated

Use another host port such as 8086 and map it to 8000.

Dockerfile not found

Run the build command from the directory containing Dockerfile.

App exits immediately

Check `docker logs`; the server should run_forever and remain in the foreground.

EXPOSE mistaken for port publishing

Use `-p` with docker run; EXPOSE alone does not publish the port.

10. What to Write / Show in Practical Record

app.py and Dockerfile.

Build output and docker images showing tags.

docker ps/port output.

Browser verification at localhost:8085.

Viva Questions and Answers

Q. What is a Docker tag?

Answer: A label/reference used to identify an image version.

Q. What does docker build -t do?

Answer: Builds an image and assigns a name and tag.

Q. What does docker tag do?

Answer: Creates another tag/reference for an existing image.

Q. What does -p mean in docker run?

Answer: Publishes a host port to a container port.

Q. What is the difference between EXPOSE and -p?

Answer: EXPOSE documents the intended container port; -p publishes a host-to-container mapping.

Q. Why listen on 0.0.0.0?

Answer: So the server accepts connections through the container's network interfaces.

Q. What does docker images show?

Answer: Local image names, tags, IDs, sizes and creation information.

Q. Why use version tags?

Answer: They help identify and deploy specific application versions.


DevOps Expanded Practical Handbook  |  Page 

SET-S – Q2: Create files and perform add, commit, log and revert operations

SET-S Q2  |  Difficulty: Very Easy

1. Aim

To create a file, stage it, commit it, view commit history and undo a later commit using git revert.

2. Objectives

Create and inspect a file in a Git repository.

Stage a new file using git add.

Record changes using git commit.

View commit history using git log.

Undo the latest change using git revert without deleting history.

3. Theory

Git records project history as commits. A commit represents a snapshot of staged changes.

The working directory contains the files being edited. The staging area contains the selected changes to be included in the next commit. `git add` moves changes into the staging area.

`git commit` records the staged snapshot in repository history. `git log` displays commit history.

`git revert` creates a new commit that applies the inverse of a selected commit. It preserves the original commit and is generally safer than rewriting shared history.

4. Requirements / Prerequisites

Git installed and configured.

A local repository. A new folder can be used for the exercise.

5. Procedure

Create a practice folder and initialize a repository, or use the GitPractical folder already initialized in the earlier exercise.

Create file1.txt with the text Hello Git.

Run `git status` and observe that the file is untracked.

Stage it using `git add file1.txt` and check status again.

Commit it using `git commit -m "First commit"`.

View the commit using `git log --oneline`.

Append a second line using `echo Welcome to Git >> file1.txt`. Stage and commit it as Second commit.

Run `git log --oneline` and verify that two commits are shown.

Run `git revert HEAD`. If Vim opens, press Esc, type `:wq` and press Enter to save and exit.

Run `git log --oneline` again. Verify that a new Revert commit appears above the second and first commits.

Open file1.txt to confirm that the line introduced by the second commit has been undone.

6. Commands / Configuration

mkdir GitPractical
cd GitPractical
git init
echo Hello Git > file1.txt
git status
git add file1.txt
git status
git commit -m "First commit"
git log --oneline

echo Welcome to Git >> file1.txt
git add file1.txt
git commit -m "Second commit"
git log --oneline

git revert HEAD
# If Vim opens: press Esc, type :wq, press Enter.
git log --oneline
cat file1.txt

7. Explanation of Important Commands / Fields

Command / Field

Purpose

echo ... > file1.txt

Creates or overwrites a file with the supplied content.

echo ... >> file1.txt

Appends content to the end of an existing file.

git status

Shows untracked, modified and staged files.

git add file1.txt

Stages the file's current content.

git commit -m

Creates a commit with the supplied message.

git log --oneline

Displays a compact commit history.

git revert HEAD

Creates a new commit that reverses the latest commit.

HEAD

A reference to the currently checked-out commit.

8. Expected Output and Verification

After the first add, status should show file1.txt as a new file staged for commit.

After the first commit, `git log --oneline` should show one commit. After the second commit, it should show two.

After revert, history should show three commits: Revert "Second commit", Second commit and First commit. The original second commit remains in history.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Nothing to commit

Check that you changed the file and staged it after the change.

Please tell me who you are

Configure user.name and user.email with git config --global.

Vim editor appears

Press Esc, type :wq and press Enter to save and exit.

Revert conflict

If later changes overlap, edit the conflicted file, stage it and continue the revert as Git instructs.

LF/CRLF warning

Common Windows line-ending warning; it usually does not mean the operation failed.

10. What to Write / Show in Practical Record

File content before and after the second commit.

git status and git log output.

Revert commit output and final history.

Final file content.

Viva Questions and Answers

Q. What does git add do?

Answer: Stages file changes for the next commit.

Q. What does git commit do?

Answer: Records the staged changes in repository history.

Q. What does git log show?

Answer: The commit history.

Q. What does git revert do?

Answer: Creates a new commit that reverses an earlier commit.

Q. Does revert delete the original commit?

Answer: No, it preserves the original history and adds an inverse commit.

Q. What is HEAD?

Answer: A reference to the currently checked-out commit.

Q. What is the staging area?

Answer: The intermediate area where changes are prepared before committing.

Q. What is the difference between > and >> in Git Bash?

Answer: `>` overwrites or creates a file; `>>` appends to it.


DevOps Expanded Practical Handbook  |  Page 

SET-T – Q2: Implement a basic rollback/redeployment strategy and analyze pipeline logs

SET-T Q2  |  Difficulty: Medium

1. Aim

To deploy an application version, update it, roll back to the previous version and inspect deployment status/log information.

2. Objectives

Understand the purpose of rollback and redeployment.

Create a Kubernetes Deployment with an initial image version.

Update the Deployment to a new version.

Inspect rollout history and roll back.

Verify the restored version and interpret status/log output.

3. Theory

A deployment releases an application version to an environment. A new release may introduce a defect or fail to start.

Rollback means returning to a previously working version. Redeployment means deploying a chosen version again. Versioned container image tags help identify the exact application release.

Kubernetes Deployments maintain rollout history. `kubectl rollout history` displays revisions, and `kubectl rollout undo` reverts to a previous revision. `kubectl rollout status` reports whether the rollout completed.

Pipeline logs record commands, output and errors from each stage. When a pipeline fails, inspect the first stage that failed and the error immediately before the final failure summary.

4. Requirements / Prerequisites

Kubernetes cluster and kubectl.

Permission to create and update Deployments.

Internet access or cached access to the selected Nginx image tags.

5. Procedure

Create a Deployment named rollback-demo using nginx:1.25-alpine.

Wait for the initial rollout to complete using `kubectl rollout status`.

Update the image to nginx:1.26-alpine using `kubectl set image`.

Wait for the updated rollout and inspect the Deployment image and rollout history.

Run `kubectl rollout undo deployment/rollback-demo` to return to the previous revision.

Wait for the rollback to complete.

Inspect the Deployment and Pods to verify the restored image version.

Review command output and events. If this is part of a Jenkins pipeline, open Console Output and identify the stage and message associated with the deployment.

Delete the Deployment after the practical.

6. Commands / Configuration

kubectl create deployment rollback-demo --image=nginx:1.25-alpine
kubectl rollout status deployment/rollback-demo

kubectl set image deployment/rollback-demo nginx=nginx:1.26-alpine
kubectl rollout status deployment/rollback-demo

kubectl rollout history deployment/rollback-demo
kubectl rollout undo deployment/rollback-demo
kubectl rollout status deployment/rollback-demo

kubectl get deployment rollback-demo -o wide
kubectl describe deployment rollback-demo
kubectl delete deployment rollback-demo

7. Explanation of Important Commands / Fields

Command / Field

Purpose

kubectl set image

Updates the image used by a Deployment's container.

kubectl rollout status

Waits for and reports rollout progress.

kubectl rollout history

Displays recorded rollout revisions.

kubectl rollout undo

Reverts a Deployment to a previous revision.

kubectl describe deployment

Shows Deployment configuration, conditions and events.

Console Output

Jenkins build log containing stage messages, command output and errors.

8. Expected Output and Verification

The first Deployment rollout should complete successfully.

After the image update, Kubernetes should create a new revision and roll out the new image.

After `rollout undo`, the Deployment should return to the previous revision. `kubectl get deployment -o wide` and `kubectl describe deployment` help verify the current image and rollout state.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Only one revision exists

Perform a successful image update first so that a previous revision is available.

Image pull fails

Inspect Pod events and verify image name, tag and registry access.

Rollout does not complete

Use `kubectl get pods` and `kubectl describe pod` to inspect readiness and events.

No previous revision available

Check rollout history and ensure Deployment changes were recorded.

Pipeline failure unclear

Read Console Output from the top of the failing stage and locate the first meaningful error.

10. What to Write / Show in Practical Record

Initial and updated image versions.

Rollout history before rollback.

Successful rollback output.

Final Deployment image and conclusion.

Viva Questions and Answers

Q. What is rollback?

Answer: Returning an application to a previously working version.

Q. What is redeployment?

Answer: Deploying an application version again to an environment.

Q. What does kubectl rollout undo do?

Answer: Reverts a Deployment to a previous rollout revision.

Q. What does rollout history show?

Answer: The recorded revisions of a Deployment.

Q. Why use image tags?

Answer: They identify application versions and support controlled deployment and rollback.

Q. What is a pipeline log?

Answer: A record of commands and output from a pipeline run.

Q. What should you inspect first in a failed pipeline?

Answer: The first failing stage and the error message preceding the failure summary.

Q. What does rollout status do?

Answer: Reports whether the Deployment rollout has completed successfully.


DevOps Expanded Practical Handbook  |  Page 

SET-V – Q1: Create a Jenkins Pipeline script for Build and Test stages

SET-V Q1  |  Difficulty: Easy–Medium

1. Aim

To create a Jenkins Pipeline with Build and Test stages, execute it and verify the result.

2. Objectives

Create a Pipeline job.

Write a Declarative Pipeline script.

Run the pipeline manually.

Inspect the stages and Console Output.

3. Theory

A Jenkins Pipeline defines a sequence of automated steps. It can be stored in a Jenkinsfile and maintained with the source code.

Declarative Pipeline uses a structured syntax. `pipeline` is the outer block, `agent` selects an execution environment, `stages` contains named stages and `steps` contains the actions in each stage.

The Build and Test stages in this example use echo commands. This demonstrates the structure without requiring a language-specific project. Actual compile and test commands can be added later.

4. Requirements / Prerequisites

Working Jenkins server and login.

Permission to create Pipeline jobs.

An available Jenkins executor/agent.

5. Procedure

Open Jenkins and select New Item.

Enter a job name such as SetV-Pipeline and select Pipeline.

Scroll to the Pipeline script area and paste the script below.

Save the job and select Build Now.

Open the new build in Build History.

Inspect Stage View and Console Output. Confirm both stages ran and the result is SUCCESS.

6. Commands / Configuration

pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building the application'
            }
        }

        stage('Test') {
            steps {
                echo 'Running tests'
            }
        }
    }
}

7. Explanation of Important Commands / Fields

Command / Field

Purpose

pipeline

Declares a Declarative Pipeline.

agent any

Allows Jenkins to use any available agent.

stages

Groups the ordered pipeline stages.

stage

Defines a named section of the pipeline.

steps

Contains the commands executed in a stage.

echo

Prints a message in the build log.

Build Now

Manually starts the pipeline.

Console Output

Displays detailed build logs.

8. Expected Output and Verification

The Pipeline view should display Build and Test stages.

Console Output should contain the build and test messages and finish with SUCCESS.

9. Common Errors and Troubleshooting

Problem

Likely cause / solution

Script syntax error

Check matching braces, quote marks and block names.

Agent unavailable

Check agent connection and executor availability.

Build queued

Wait for an executor or ask the administrator to check agent status.

A real build command fails

Verify that the required language runtime/build tool is installed on the selected agent.

10. What to Write / Show in Practical Record

Pipeline script.

Stage View showing Build and Test.

Console Output and final SUCCESS result.

Viva Questions and Answers

Q. What is Jenkins Pipeline?

Answer: A code-defined workflow for automating build, test and deployment steps.

Q. What is a Jenkinsfile?

Answer: A file containing the Pipeline definition, usually stored with source code.

Q. What is agent any?

Answer: It allows Jenkins to select any available agent.

Q. What is a stage?

Answer: A logical section of a pipeline.

Q. What is a step?

Answer: An individual action performed inside a stage.

Q. What is Declarative Pipeline?

Answer: A structured Pipeline syntax with defined blocks and directives.

Q. How can a pipeline be triggered manually?

Answer: Select Build Now or Build with Parameters if configured.

Q. Where do you view pipeline errors?

Answer: In the failing stage and the build's Console Output.


DevOps Expanded Practical Handbook  |  Page 

Appendix A – Command Reference

Area

Command

Purpose

Git

git init

Initialize repository

Git

git status

Check working tree/staging area

Git

git add .

Stage changes in current directory

Git

git commit -m "message"

Create commit

Git

git log --oneline

Compact commit history

Git

git switch -c branch

Create and switch branch

Git

git merge branch

Merge named branch into current branch

Git

git revert HEAD

Create commit that reverses latest commit

Docker

docker images

List images

Docker

docker pull IMAGE

Download image

Docker

docker build -t NAME:TAG .

Build and tag image

Docker

docker run -d --name NAME -p H:C IMAGE

Run detached container with port mapping

Docker

docker ps -a

List all containers

Docker

docker logs NAME

Read container logs

Docker

docker inspect NAME

Detailed object information

Docker

docker stop NAME

Stop container

Docker

docker rm NAME

Remove container

Docker

docker rmi IMAGE

Remove image

Docker

docker volume ls

List volumes

Jenkins

Build Now

Manually start job

Jenkins

Console Output

Inspect build log

Maven

mvn clean test package

Clean, test and package project

Gradle

./gradlew clean test build

Run Gradle wrapper tasks

Kubernetes

kubectl get pods

List Pods

Kubernetes

kubectl describe pod NAME

Inspect Pod and events

Kubernetes

kubectl logs NAME

Read Pod container logs

Kubernetes

kubectl apply -f FILE.yaml

Apply manifest

Kubernetes

kubectl get services

List Services

Kubernetes

kubectl scale deployment NAME --replicas=N

Manually change replica count

Kubernetes

kubectl rollout undo deployment/NAME

Roll back Deployment

Appendix B – Sample Practical Record Conclusion

Thus, the required DevOps practical was performed successfully. The configuration/commands were executed, the resulting status was verified, and the expected output was obtained.

Appendix C – Official Documentation for Further Reference

Git documentation: https://git-scm.com/doc

Docker documentation: https://docs.docker.com/

Kubernetes documentation: https://kubernetes.io/docs/

Jenkins documentation: https://www.jenkins.io/doc/

Apache Maven guides: https://maven.apache.org/guides/

Gradle user manual: https://docs.gradle.org/current/userguide/userguide.html

DevOps Expanded Practical Handbook  |  Page 