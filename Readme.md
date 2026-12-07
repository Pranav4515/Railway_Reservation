DEVOPS PRACTICALS
Complete Practical Manual


All questions from Sets A, B, C, D, E, P, Q, R, S, T and V


Includes aim, objectives, theory, prerequisites, step-by-step procedure, commands/configuration, expected results, troubleshooting and viva questions with answers.



Coverage

Details

Total practicals

22 (both Q1 and Q2 from every supplied set)

Platforms

Windows + Git Bash, Docker Desktop, Jenkins, Maven, Kubernetes/Minikube, cloud VM

Approach

Beginner-friendly, exam-oriented procedures


Student: ______________________________

Class / Roll No.: _______________________

Academic Year: _________________________


DevOps Practical Manual  |  Page 

How to Use This Manual

This manual covers every alternative in the supplied list, not just one option from each OR pair.

Use Git Bash for Git commands. Docker commands can also be run from Git Bash or PowerShell.

Use a terminal opened in the project folder unless a step says otherwise.

For Docker practicals, Docker Desktop must be installed and running.

For Kubernetes practicals, a local cluster such as Minikube must be installed and started, or use the cluster provided by your lab.

For Jenkins practicals, use the lab's Jenkins server if one is provided. Local installation may require administrator access and Java.

Replace sample names, ports, repository URLs, credentials IDs and cloud values with the values provided by your instructor.

Never put real passwords, access keys or personal access tokens directly into scripts or screenshots.

Quick Setup Checklist

Tool

Check command

What success looks like

Git

git --version

Git version is printed

Docker

docker --version

Docker version is printed

Docker engine

docker info

Server information appears; no daemon connection error

Java

java -version

Installed Java version appears

Maven

mvn -version

Maven and Java versions appear

kubectl

kubectl version --client

Client version appears

Minikube

minikube status

Host, kubelet and apiserver show Running

Contents – All 22 Practicals

A-Q1 Git installation, configuration, repository initialization and status

A-Q2 Jenkins pipeline with build and test stages

B-Q1 Docker container lifecycle and image management

B-Q2 Kubernetes Service to expose an application

C-Q1 Git branches, merge and conflict resolution

C-Q2 Basic Dockerfile

D-Q1 Load distribution and basic auto-scaling concepts

D-Q2 Jenkins installation and Freestyle Job with Git integration

E-Q1 Automatic Jenkins build triggers on code commit

E-Q2 Deploy an application to Kubernetes or a cloud VM

P-Q1 Install Maven/Gradle and understand lifecycle phases

P-Q2 Deploy a basic Kubernetes Pod using YAML

Q-Q1 Jenkins job for automated Maven/Gradle builds

Q-Q2 Inspect pod logs, describe pod states and troubleshoot failures

R-Q1 Inspect container logs, ports, volumes and lifecycle

R-Q2 Deploy a basic Kubernetes Pod using YAML

S-Q1 Build/tag Docker images and run containers on custom ports

S-Q2 Git add, commit, log and revert

T-Q1 Git branches, merge and conflict resolution

T-Q2 Basic rollback/redeployment strategy and pipeline logs

V-Q1 Jenkins pipeline with build and test stages

V-Q2 Docker container lifecycle and image management


DevOps Practical Manual  |  Page 

A-Q1. Install Git, configure credentials, initialize a repository and check status

SET-A Q1  |  Difficulty: Very Easy

Aim

Install Git, configure the user name and email, create a local repository and inspect its status.

Objectives

Verify Git installation.

Set global user.name and user.email.

Create a project folder and initialize it.

Check the repository status.

Theory

Git is a distributed version control system. A repository stores project history. `git init` creates a repository in the current folder. Git identity is recorded in commits, so user.name and user.email should be configured before committing. `git status` reports untracked, modified and staged files.

Requirements / Prerequisites

Windows computer with Git for Windows installed.

Git Bash (UCRT64) or another terminal.

A name and email to use as Git commit identity.

Procedure

Open Git Bash.

Check the installation using `git --version`. If Git is not installed, install Git for Windows using the default options from git-scm.com.

Configure the global user name and email.

Verify the configuration.

Create a folder named GitPractical and move into it.

Initialize the repository using `git init`.

Run `git status` and observe the current branch and clean/untracked state.

Commands

git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --list
mkdir GitPractical
cd GitPractical
git init
git status

Expected Result

Git prints its version. The configuration list contains user.name and user.email. `git init` reports that an empty repository was initialized. `git status` shows the current branch and, before any files are added, reports that there are no commits yet.

Common Errors and Fixes

If `git` is not recognized, install Git for Windows and reopen Git Bash/VS Code.

If the name or email is wrong, run the corresponding `git config --global` command again.

The default branch may be named main or master; either is acceptable unless your instructor specifies one.

Viva Questions with Answers

Q. What is Git?

Ans. Git is a distributed version control system used to track changes in files and collaborate on software.

Q. What is GitHub?

Ans. GitHub is an online platform for hosting Git repositories and collaborating.

Q. What does git init do?

Ans. It initializes a new local Git repository by creating a .git directory.

Q. What is git status?

Ans. It shows the state of the working tree and staging area.

Q. What is the staging area?

Ans. It is the intermediate area where selected changes are prepared before a commit.


DevOps Practical Manual  |  Page 

A-Q2. Create a Jenkins pipeline script for build and test stages

SET-A Q2  |  Difficulty: Easy–Medium

Aim

Create and run a Declarative Jenkins Pipeline containing Build and Test stages.

Objectives

Understand the basic Jenkins pipeline structure.

Create a pipeline job.

Add Build and Test stages.

Run the pipeline and inspect the result.

Theory

A Declarative Pipeline uses the `pipeline` block. `agent any` allows Jenkins to select an available agent. `stages` contains one or more named stages, and `steps` contains commands or pipeline steps. The example uses `echo` so it can run without a particular programming language or build tool. In a real project, replace the echo statements with actual build and test commands.

Requirements / Prerequisites

A working Jenkins instance and login.

Permission to create a Pipeline job.

A browser connected to Jenkins.

Procedure

Open Jenkins and sign in.

Select New Item, enter a job name such as Demo-Pipeline, choose Pipeline and select OK.

Scroll to the Pipeline section and choose Pipeline script.

Paste the Declarative Pipeline shown below.

Save the job.

Select Build Now.

Open the build number and select Console Output; confirm that both Build and Test messages appear and the build finishes successfully.

Configuration / Program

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

Expected Result

The Pipeline view shows Build and Test stages. Console Output displays the two echo messages and the build result is SUCCESS.

Common Errors and Fixes

If the job stays in the queue, check whether an executor/agent is available.

If the script has a syntax error, check braces, quotes and stage names.

If Jenkins reports that no Pipeline job type is available, verify that the Pipeline plugin is installed.

Viva Questions with Answers

Q. What is Jenkins?

Ans. Jenkins is an automation server commonly used to automate build, test and deployment tasks.

Q. What is a pipeline?

Ans. A pipeline is a sequence of automated stages that deliver software.

Q. What is a Jenkinsfile?

Ans. A text file that defines a Jenkins Pipeline, usually stored with the project source.

Q. What is an agent?

Ans. A machine or execution environment where pipeline steps run.

Q. What is a stage?

Ans. A logical section of a pipeline, such as Build or Test.


DevOps Practical Manual  |  Page 

B-Q1. Create, start, stop and remove containers; manage Docker images

SET-B Q1 and SET-V Q2  |  Difficulty: Easy

Aim

Manage Docker images and demonstrate the container lifecycle: create, start, inspect, stop and remove.

Objectives

List and download an image.

Create and start a container.

View running and stopped containers.

Stop and remove a container and remove an image.

Theory

A Docker image is a packaged template containing application files and dependencies. A container is an instance of an image. The container lifecycle includes creation, running, stopping and removal. Images can be pulled from a registry such as Docker Hub. Container names make it easier to refer to a specific container.

Requirements / Prerequisites

Docker Desktop installed and running.

Terminal such as Git Bash, PowerShell or VS Code terminal.

Internet access to pull nginx:alpine the first time.

Procedure

Start Docker Desktop and wait until its engine is running.

Open Git Bash and verify Docker using `docker version` or `docker info`.

List the images already present.

Pull the nginx:alpine image.

Create a container named webdemo.

Start the container and list running containers.

View its logs.

Stop the container and confirm it is no longer in the running list.

Start it again if desired, then remove it.

Remove the image after no container is using it.

Commands

# List local images
docker images

# Pull a small image
docker pull nginx:alpine

# Create a container
docker create --name webdemo nginx:alpine

# Start and inspect it
docker start webdemo
docker ps
docker ps -a

# View logs
docker logs webdemo

# Stop, restart and remove
docker stop webdemo
docker start webdemo
docker rm -f webdemo

# Remove image (only after containers using it are removed)
docker rmi nginx:alpine

Expected Result

The image appears in `docker images`. The container appears in `docker ps` while running and in `docker ps -a` after it stops. After removal, it no longer appears. The image can be removed once no container depends on it.

Common Errors and Fixes

If Docker cannot connect to the daemon, open Docker Desktop and wait for it to finish starting.

If the name is already in use, remove the old container or choose another name.

If image removal says it is in use, remove the related container first.

If the pull fails, check internet access and Docker Hub availability.

Viva Questions with Answers

Q. What is Docker?

Ans. Docker is a platform for packaging and running applications in containers.

Q. What is an image?

Ans. An image is a read-only template used to create containers.

Q. What is a container?

Ans. A container is a runnable instance of an image.

Q. Difference between docker stop and docker rm?

Ans. stop stops a running container; rm removes a stopped container. `docker rm -f` force-removes a running container.

Q. What does docker ps show?

Ans. It lists running containers; `docker ps -a` lists all containers, including stopped ones.


DevOps Practical Manual  |  Page 

B-Q2. Create a Kubernetes Service to expose an application

SET-B Q2  |  Difficulty: Medium

Aim

Create a Kubernetes Service that provides a stable network endpoint to access application Pods.

Objectives

Understand Pods, labels and Services.

Deploy a sample web application.

Expose it using a Service.

Inspect and test the Service.

Theory

A Pod runs one or more containers. A Service provides a stable IP/DNS name and routes traffic to matching Pods using label selectors. A ClusterIP Service is reachable inside the cluster. A NodePort Service exposes a port on each cluster node and is useful for a simple local demonstration. The Service selector must match the Pod labels.

Requirements / Prerequisites

A Kubernetes cluster (Minikube or lab cluster).

kubectl installed and configured.

For Minikube, Docker Desktop or another supported driver.

Procedure

Start the local cluster if using Minikube.

Check that kubectl can communicate with the cluster.

Create an nginx Deployment with two replicas and label app=web.

Create a NodePort Service selecting app=web.

Check the Deployment, Pods and Service.

If using Minikube, obtain the Service URL and open it in a browser.

Delete the resources after the demonstration.

Commands

minikube start
kubectl get nodes

kubectl create deployment web --image=nginx:alpine
kubectl scale deployment web --replicas=2
kubectl expose deployment web --type=NodePort --port=80

kubectl get deployments
kubectl get pods --show-labels
kubectl get services
minikube service web --url

kubectl delete service web
kubectl delete deployment web

Expected Result

Two nginx Pods should become Ready. `kubectl get services` should show a Service named web with type NodePort and port mapping. Opening the Minikube Service URL should show the nginx welcome page.

Common Errors and Fixes

If Pods show ImagePullBackOff, inspect `kubectl describe pod <pod-name>` and check image/network access.

If Service has no endpoints, compare its selector with Pod labels using `kubectl get pods --show-labels`.

If Minikube is not running, run `minikube start` and check `minikube status`.

A NodePort URL may vary by cluster driver; use `minikube service web --url` rather than guessing.

Viva Questions with Answers

Q. What is a Kubernetes Service?

Ans. A resource that provides a stable network endpoint for a set of Pods.

Q. What is ClusterIP?

Ans. The default Service type; it exposes the Service inside the cluster.

Q. What is NodePort?

Ans. It exposes a Service on a port on each cluster node.

Q. What is a selector?

Ans. A label query used by a Service to identify the Pods receiving traffic.

Q. Why are Services needed?

Ans. Pod IPs can change; a Service provides a stable way to reach matching Pods.


DevOps Practical Manual  |  Page 

C-Q1. Create branches, merge and resolve merge conflicts

SET-C Q1 and SET-T Q1  |  Difficulty: Medium

Aim

Create Git branches, make independent changes, merge branches and resolve a merge conflict.

Objectives

Create and switch branches.

Commit changes on separate branches.

Merge one branch into another.

Create and resolve a deliberate conflict.

Theory

A branch is an independent line of development. A merge combines changes from another branch into the current branch. A merge conflict occurs when Git cannot automatically combine changes, commonly because the same lines were changed differently in two branches. Conflict markers show the competing versions; the user edits the file, stages it and completes the merge commit.

Requirements / Prerequisites

Git installed and configured.

A local repository with at least one commit.

Procedure

Create a folder and initialize a repository, or use a new practice repository.

Create a file and make an initial commit on main.

Create a feature branch and change a line in the file; commit the change.

Switch back to main and change the same line differently; commit it.

Merge feature into main. Git should report a conflict.

Open the conflicted file and inspect the conflict markers.

Edit the file to keep the intended final content and remove all conflict markers.

Stage the resolved file and complete the merge commit.

Check the commit history.

Commands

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
# A conflict is expected here.

# Open settings.txt in VS Code, choose the final value,
# delete all <<<<<<<, ======= and >>>>>>> markers, then save.

git add settings.txt
git commit -m "Resolve merge conflict"
git log --oneline --graph --all

Expected Result

The merge initially reports a conflict. After editing and staging the file, the merge commit is created. `git log --oneline --graph --all` shows the branch history.

Common Errors and Fixes

If `git switch main` fails because the branch is named master, use `git branch` to check the branch name and switch to the displayed default branch.

Do not leave conflict markers in the final file.

If Git says there is nothing to commit after resolving, verify that you saved the edited file and staged it.

Viva Questions with Answers

Q. What is a branch?

Ans. A separate line of development in a repository.

Q. What is merging?

Ans. Combining changes from one branch into another.

Q. What is a merge conflict?

Ans. A situation where Git cannot automatically decide how to combine changes.

Q. How do you see branches?

Ans. Use `git branch`.

Q. How do you complete a conflict resolution?

Ans. Edit the file, save it, run git add, then commit the merge if Git requires it.


DevOps Practical Manual  |  Page 

C-Q2. Write a basic Dockerfile for a simple application

SET-C Q2  |  Difficulty: Very Easy

Aim

Create a Dockerfile for a simple Python application, build an image and run a container.

Objectives

Create a simple application file.

Write Dockerfile instructions.

Build a Docker image.

Run the image as a container.

Theory

A Dockerfile is a text file containing instructions used by Docker to build an image. `FROM` selects a base image, `WORKDIR` sets the working directory, `COPY` copies files into the image, and `CMD` defines the default command when a container starts.

Requirements / Prerequisites

Docker Desktop installed and running.

Git Bash and VS Code.

Internet access for the initial Python base-image download.

Procedure

Create and open a folder named DockerPractical.

Create app.py containing a print statement.

Create a file named exactly Dockerfile (no .txt extension).

Add the Dockerfile instructions shown below and save it.

Build the image from the current directory.

Run the image and check the output.

Commands

mkdir DockerPractical
cd DockerPractical
echo print("Hello from Docker") > app.py
code .

# In VS Code create a file named Dockerfile and save it.
docker build -t myapp .
docker run --name myapp-container myapp
docker ps -a
docker rm myapp-container

Configuration / Program

FROM python:3.12
WORKDIR /app
COPY app.py .
CMD ["python", "app.py"]

Expected Result

The build completes and creates an image tagged myapp. Running the image prints `Hello from Docker` and the container exits successfully because the Python program finishes.

Common Errors and Fixes

Make sure the file is named Dockerfile, not Dockerfile.txt.

Run `docker build` from the folder containing both Dockerfile and app.py.

If Docker daemon is unavailable, start Docker Desktop.

If the image download fails, check network connectivity.

Viva Questions with Answers

Q. What is a Dockerfile?

Ans. A text file containing instructions to build a Docker image.

Q. What does FROM do?

Ans. It specifies the base image.

Q. What does WORKDIR do?

Ans. It sets the working directory for later instructions.

Q. What does COPY do?

Ans. It copies files from the build context into the image.

Q. Difference between CMD and RUN?

Ans. RUN executes commands while building the image; CMD specifies the default command when a container starts.


DevOps Practical Manual  |  Page 

D-Q1. Analyze load distribution and demonstrate basic auto-scaling concepts

SET-D Q1  |  Difficulty: Medium–Hard

Aim

Observe how requests are distributed across multiple application replicas and demonstrate scaling the number of replicas.

Objectives

Understand load balancing and horizontal scaling.

Deploy multiple replicas.

Observe Service endpoints.

Scale replicas up and down and compare.

Theory

Load balancing distributes incoming requests across multiple healthy application instances. Horizontal scaling changes the number of replicas. Kubernetes Deployments maintain the desired replica count, while a Service distributes traffic to matching Pods. This exercise demonstrates manual scaling, not a production-grade autoscaler. Metrics-based autoscaling requires a metrics provider and resource requests.

Requirements / Prerequisites

Kubernetes cluster and kubectl.

Minikube is suitable for a local demonstration.

A terminal.

Procedure

Start Minikube and verify the node.

Deploy an nginx application with two replicas.

Expose the Deployment through a Service.

Inspect Pods and Service endpoints.

Scale the Deployment to four replicas.

Check that four Pods become Ready and that Service endpoints include the replicas.

Scale back to two and verify the count.

Delete the resources.

Commands

minikube start
kubectl create deployment webscale --image=nginx:alpine
kubectl scale deployment webscale --replicas=2
kubectl expose deployment webscale --type=NodePort --port=80
kubectl get pods -o wide
kubectl get endpoints webscale

# Scale out
kubectl scale deployment webscale --replicas=4
kubectl get pods -w

# Inspect service and endpoints
kubectl get service webscale
kubectl get endpoints webscale

# Scale in and clean up
kubectl scale deployment webscale --replicas=2
kubectl delete service webscale
kubectl delete deployment webscale

Expected Result

The Deployment first maintains two replicas, then four after scaling out, and finally two after scaling in. The Service remains a stable endpoint and routes traffic to ready Pods matching its selector.

Common Errors and Fixes

If new Pods remain Pending, inspect node capacity using `kubectl describe pod <name>`.

If the Service has no endpoints, inspect Pod labels and Service selector.

Do not claim that this command demonstrates automatic CPU-based scaling; `kubectl scale` is manual scaling.

For HPA, a metrics server and CPU/memory resource requests are needed.

Viva Questions with Answers

Q. What is load balancing?

Ans. Distributing incoming requests across multiple application instances.

Q. What is horizontal scaling?

Ans. Increasing or decreasing the number of application replicas.

Q. What is a replica?

Ans. An additional instance of an application Pod maintained by a controller.

Q. What is HPA?

Ans. Horizontal Pod Autoscaler adjusts replica count based on configured metrics.

Q. Is kubectl scale automatic?

Ans. No. It changes replicas manually; HPA is used for metrics-based automatic scaling.


DevOps Practical Manual  |  Page 

D-Q2. Install Jenkins, create a Freestyle Job and integrate Git

SET-D Q2  |  Difficulty: Medium

Aim

Install or access Jenkins, create a Freestyle project, connect it to a Git repository and trigger a build manually.

Objectives

Understand Jenkins and Freestyle projects.

Create a Freestyle job.

Configure source-code management using Git.

Run the job manually and inspect console output.

Theory

Jenkins is an automation server. A Freestyle project is a configurable job type where source control, build triggers, build steps and post-build actions are configured through the UI. Git integration allows Jenkins to check out source code before running build steps.

Requirements / Prerequisites

Jenkins server with login access.

Git installed on the Jenkins agent or server.

A reachable Git repository URL (public repository is simplest).

If installing locally: supported Java runtime and administrator permission.

Procedure

Use the Jenkins server provided by the lab, or install Jenkins using the official Windows installer/package and follow its first-time setup.

Open the Jenkins dashboard and sign in.

Select New Item, enter a name, choose Freestyle project and select OK.

Under Source Code Management, select Git and enter the repository URL.

If the repository is private, add credentials through Jenkins Credentials; do not paste passwords into a public job configuration.

Under Build Steps, choose Execute shell on Linux agents or Execute Windows batch command on Windows agents.

Enter a simple command such as `git --version` or `echo Build started`.

Save the job and select Build Now.

Open the build number and Console Output to confirm checkout and build-step results.

Commands

# Example build step on a Linux agent
echo "Build started"
git --version
echo "Build completed"

# Windows batch alternative
echo Build started
git --version
echo Build completed

Expected Result

The build appears in Build History. Console Output shows repository checkout (if configured) and the build-step messages. The result should be SUCCESS.

Common Errors and Fixes

If Git is not found, install Git on the Jenkins agent and configure the tool path.

If checkout fails, verify repository URL, network access and credentials.

If the job cannot find an executor, check agent connectivity and executor availability.

Menu names can differ slightly by Jenkins version and installed plugins.

Viva Questions with Answers

Q. What is a Freestyle project?

Ans. A Jenkins job configured through the web UI using SCM, triggers and build steps.

Q. What is SCM?

Ans. Source Code Management; it tracks and manages source code, for example using Git.

Q. What is Build Now?

Ans. It manually starts a Jenkins build.

Q. What is Console Output?

Ans. The log showing the actions and messages from a build.

Q. Why add Git credentials?

Ans. To allow Jenkins to authenticate when accessing a private repository.


DevOps Practical Manual  |  Page 

E-Q1. Configure automatic build triggers on code commit and analyze results

SET-E Q1  |  Difficulty: Medium

Aim

Configure a Jenkins job so that a source-code change can trigger a build automatically, then inspect the build result.

Objectives

Understand automatic build triggers.

Configure a Git-based Jenkins job.

Enable a commit trigger appropriate to the lab environment.

Make a change and inspect the resulting build.

Theory

Continuous Integration (CI) encourages frequent integration of code changes. Jenkins can start builds when a repository changes. Common approaches include webhooks (the Git hosting service notifies Jenkins) and polling SCM (Jenkins checks the repository at intervals). Webhooks require Jenkins to be reachable by the Git host and correctly configured; polling is a fallback where inbound webhook access is unavailable.

Requirements / Prerequisites

Jenkins job connected to a Git repository.

Permission to configure the job and repository webhook, if using webhooks.

Jenkins URL reachable by the Git hosting provider for webhook-based triggering.

Procedure

Open the Jenkins job configuration.

Under Build Triggers, choose the trigger supported by your lab: GitHub hook trigger for GITScM polling for webhook integration, or Poll SCM for periodic checking.

For Poll SCM, enter a schedule such as `H/5 * * * *` to check approximately every five minutes (the exact timing is distributed by Jenkins).

For webhook mode, configure the repository webhook to point to the Jenkins webhook endpoint required by the installed integration/plugin; ensure network access and plugin setup.

Save the job.

Make and push a small change to the configured repository.

Wait for the webhook event or next polling interval.

Open Build History and Console Output; inspect whether the build succeeded or failed.

Commands

# Make a sample change in the local Git repository
echo "Automatic trigger test" >> trigger-test.txt
git add trigger-test.txt
git commit -m "Test automatic Jenkins trigger"
git push

# Poll SCM schedule example in Jenkins UI:
H/5 * * * *

Expected Result

A new Jenkins build should appear after the commit is pushed and the configured trigger is received or the polling interval runs. Console Output should show the checkout revision and job result.

Common Errors and Fixes

A webhook will not reach a Jenkins instance that is only available on localhost unless a permitted network route/tunnel is provided.

Check webhook delivery history on the Git hosting service.

For Poll SCM, confirm the repository URL and credentials and allow time for the next polling interval.

If no new build occurs, verify that the commit was pushed to the branch Jenkins is building.

Viva Questions with Answers

Q. What is a build trigger?

Ans. An event or schedule that starts a Jenkins build.

Q. What is a webhook?

Ans. An HTTP notification sent by a service when an event such as a push occurs.

Q. What is Poll SCM?

Ans. A Jenkins trigger that checks the source repository periodically for changes.

Q. Difference between webhook and Poll SCM?

Ans. A webhook pushes an event to Jenkins; Poll SCM makes Jenkins check the repository on a schedule.

Q. What is CI?

Ans. Continuous Integration is the practice of frequently integrating code changes and validating them with automated builds and tests.


DevOps Practical Manual  |  Page 

E-Q2. Deploy an application to a Kubernetes cluster or cloud VM

SET-E Q2  |  Difficulty: Medium–Hard

Aim

Deploy a basic web application to a Kubernetes cluster or a cloud virtual machine and verify that it is accessible.

Objectives

Understand deployment targets.

Deploy an application to Kubernetes or a VM.

Expose the application safely.

Verify deployment and inspect logs.

Theory

A deployment makes an application available in a target environment. Kubernetes runs applications as Pods managed by Deployments and exposes them through Services. A cloud VM is a virtual server where an application can run directly or inside Docker. Cloud firewall/security-group rules must permit only the required traffic. Use the method and provider assigned by the instructor.

Requirements / Prerequisites

Choose one route: Kubernetes cluster or cloud VM.

Kubernetes route: kubectl access and a running cluster.

VM route: cloud account, VM access, SSH key and permission to create a VM.

A simple web application or nginx image.

Procedure

Kubernetes route: verify cluster access using `kubectl get nodes`.

Create a Deployment using nginx:alpine.

Expose it with a Service (NodePort for a local cluster, or LoadBalancer where supported).

Check Pods and Services and access the provided endpoint.

VM route: create a Linux VM using the lab-approved cloud provider and a permitted size/region.

Configure the VM firewall/security group to allow SSH only from an approved source and HTTP port 80 if needed.

Connect using SSH, install Docker using the provider/OS-supported instructions, and run an nginx container.

Open the VM public IP in a browser and verify the nginx page.

Stop/delete lab resources when finished to avoid charges.

Commands

# Kubernetes deployment route
kubectl create deployment cloud-demo --image=nginx:alpine
kubectl expose deployment cloud-demo --type=NodePort --port=80
kubectl get pods
kubectl get services
# For Minikube:
minikube service cloud-demo --url

# VM route: after SSH login to a Linux VM with Docker available
docker run -d --name web -p 80:80 nginx:alpine
docker ps
docker logs web

# Cleanup on VM when finished
docker rm -f web

Expected Result

For Kubernetes, the Deployment shows a Ready Pod and the Service exposes the application. For a VM, `docker ps` shows the nginx container and the browser displays the nginx welcome page at the VM's public IP.

Common Errors and Fixes

If the Kubernetes Pod is not Ready, inspect `kubectl describe pod` and `kubectl logs`.

If a VM website does not load, check the VM state, public IP, container status and firewall/security-group inbound rule for port 80.

Never expose SSH to all internet sources unless the lab explicitly requires it and the instructor approves.

Cloud provider interfaces and free-tier limits change; follow the lab's assigned provider instructions and delete resources after use.

Viva Questions with Answers

Q. What is a deployment?

Ans. The process of releasing and running an application in a target environment.

Q. What is a VM?

Ans. A virtual machine is a software-based computer with allocated compute, memory and storage.

Q. What is a security group?

Ans. A virtual firewall controlling allowed inbound and outbound traffic for cloud resources.

Q. What is a Kubernetes Deployment?

Ans. A controller that manages ReplicaSets and maintains the desired number of Pods.

Q. Why verify logs after deployment?

Ans. Logs help confirm application startup and diagnose runtime failures.


DevOps Practical Manual  |  Page 

P-Q1. Install Maven/Gradle and understand build lifecycle phases

SET-P Q1  |  Difficulty: Easy–Medium

Aim

Install Maven or Gradle, verify the installation and understand the major build lifecycle tasks.

Objectives

Install a Java Development Kit.

Install Maven or Gradle.

Verify versions.

Run a simple build and identify lifecycle phases.

Theory

Maven and Gradle are build automation tools. Maven uses a standard lifecycle with phases such as validate, compile, test, package, verify, install and deploy. Running a later phase executes earlier phases in the same lifecycle. Gradle uses tasks such as clean, compileJava, test, build and assemble. This practical demonstrates Maven; Gradle equivalents are listed for reference.

Requirements / Prerequisites

JDK installed and JAVA_HOME/PATH configured.

Internet access for downloading dependencies.

Maven or Gradle installed, or a lab-provided environment.

Procedure

Install a supported JDK and verify `java -version`.

Install Apache Maven and add its bin directory to PATH, or use the lab-provided Maven installation.

Open a new terminal and verify `mvn -version`.

Create a sample Maven project using an archetype or use an instructor-provided Maven project.

Move to the project folder containing pom.xml.

Run `mvn clean`, `mvn compile`, `mvn test` and `mvn package`.

Observe the target directory and generated JAR file.

For Gradle, verify `gradle -version` and run `gradle tasks` in a Gradle project.

Commands

java -version
mvn -version

# In a Maven project folder containing pom.xml
mvn clean
mvn compile
mvn test
mvn package

# Optional: install artifact in local Maven repository
mvn install

# Gradle alternatives, in a Gradle project folder
gradle -version
gradle clean
gradle test
gradle build

Expected Result

Java and Maven versions are printed. Maven reports BUILD SUCCESS for successful phases. The package phase creates an artifact, usually under the target directory. Gradle build runs the tasks required by the project.

Common Errors and Fixes

If `mvn` is not recognized, check Maven's bin directory in PATH and reopen the terminal.

If Maven cannot find Java, configure JAVA_HOME to the JDK installation.

If dependency downloads fail, check internet/proxy settings.

Run Maven commands from the directory containing pom.xml.

Viva Questions with Answers

Q. What is Maven?

Ans. A Java build automation and dependency management tool.

Q. What is pom.xml?

Ans. Maven's Project Object Model file containing project configuration and dependencies.

Q. What is a lifecycle?

Ans. An ordered set of phases that perform a build process.

Q. Name common Maven phases.

Ans. validate, compile, test, package, verify, install and deploy.

Q. What does mvn clean do?

Ans. It removes generated build output, typically the target directory.

Q. What is the difference between Maven and Gradle?

Ans. Both automate builds; Maven is convention/XML based while Gradle uses a programmable build system with Groovy or Kotlin DSL.


DevOps Practical Manual  |  Page 

P-Q2. Deploy a basic Pod using YAML configuration files

SET-P Q2 and SET-R Q2  |  Difficulty: Easy

Aim

Define a Kubernetes Pod in a YAML file, deploy it and inspect its status.

Objectives

Understand the basic Pod YAML structure.

Create a Pod manifest.

Apply the manifest.

Inspect and delete the Pod.

Theory

A Pod is the smallest deployable unit in Kubernetes and can contain one or more containers that share network and storage resources. A YAML manifest describes the desired state. `apiVersion`, `kind`, `metadata` and `spec` are common top-level fields. `kubectl apply -f` creates or updates resources described in a file.

Requirements / Prerequisites

Kubernetes cluster running.

kubectl configured.

Text editor such as VS Code.

Procedure

Start Minikube if using a local cluster.

Create a file named pod.yaml in a working folder.

Paste the YAML configuration below and save it.

Apply the manifest using kubectl.

Check Pod status until it becomes Running.

Describe the Pod and inspect its logs.

Delete the Pod using the manifest.

Commands

# Save the YAML as pod.yaml
kubectl apply -f pod.yaml
kubectl get pods
kubectl describe pod nginx-pod
kubectl logs nginx-pod
kubectl delete -f pod.yaml

Configuration / Program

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

Expected Result

`kubectl get pods` shows nginx-pod. Its status should become Running and READY should show 1/1. `kubectl describe` shows events, image and container information.

Common Errors and Fixes

If status is ImagePullBackOff, inspect the image name and network access.

If status is Pending, inspect events with `kubectl describe pod nginx-pod`.

If kubectl cannot connect, check cluster status and current context.

YAML indentation matters; use spaces, not tabs.

Viva Questions with Answers

Q. What is a Pod?

Ans. The smallest deployable unit in Kubernetes, containing one or more containers.

Q. What is YAML?

Ans. A human-readable data serialization format commonly used for configuration.

Q. What does apiVersion specify?

Ans. The Kubernetes API version for the resource kind.

Q. What does kind: Pod mean?

Ans. The manifest describes a Pod resource.

Q. What does kubectl apply -f do?

Ans. It creates or updates resources described in a file.


DevOps Practical Manual  |  Page 

Q-Q1. Configure a Jenkins job to execute automated Maven/Gradle builds

SET-Q Q1  |  Difficulty: Medium

Aim

Configure a Jenkins job to check out a Java project and execute its Maven or Gradle build.

Objectives

Connect Jenkins to a source repository.

Configure the build tool.

Execute build/test commands.

Inspect build results and artifacts.

Theory

Jenkins can automate Maven and Gradle builds. The job checks out source code and invokes the build tool. A Maven project normally contains pom.xml; a Gradle project normally contains build.gradle or build.gradle.kts. Jenkins can use a configured tool installation or a build tool already available on the agent.

Requirements / Prerequisites

Jenkins server and an agent with Java and Maven/Gradle.

A repository containing a valid Maven or Gradle project.

Git access and credentials if the repository is private.

Procedure

Open Jenkins and create a Freestyle project.

Configure Source Code Management as Git and enter the repository URL.

Under Build Environment/Tools, select the configured Maven or Gradle installation if the job offers that option.

Under Build Steps, add Invoke top-level Maven targets and enter `clean test package`, or choose Execute shell/Windows batch and run the Gradle command.

Save and select Build Now.

Inspect Console Output for dependency resolution, tests and BUILD SUCCESS/BUILD FAILURE.

If desired, configure artifact archiving for the generated JAR.

Commands

# Maven build step
mvn clean test package

# Gradle build step (use the project's wrapper if available)
./gradlew clean test build

# Windows batch alternative
gradlew.bat clean test build

Expected Result

Jenkins checks out the project, executes the selected build command and reports SUCCESS if compilation and tests pass. Maven output normally reports BUILD SUCCESS; Gradle completes with BUILD SUCCESSFUL.

Common Errors and Fixes

If Maven/Gradle is not found, configure the tool in Jenkins or use the project wrapper.

If Java version is incompatible, use the JDK required by the project.

If tests fail, read the first relevant test failure in Console Output.

For Windows agents use `gradlew.bat`; for Unix-like agents use `./gradlew`.

Viva Questions with Answers

Q. What is automated build?

Ans. A build executed by a tool such as Jenkins without manually running each build step.

Q. What is a dependency?

Ans. An external library or component required by a project.

Q. What is Maven package phase?

Ans. It packages compiled code into a distributable artifact such as a JAR.

Q. What is Gradle Wrapper?

Ans. A project-provided script that downloads/uses the specified Gradle version.

Q. Why integrate Jenkins with Git?

Ans. So Jenkins can retrieve the latest project source code before building.


DevOps Practical Manual  |  Page 

Q-Q2. Inspect Pod logs, describe Pod states and troubleshoot failures

SET-Q Q2  |  Difficulty: Easy

Aim

Use kubectl commands to inspect Pod status, events and logs and diagnose common Pod failures.

Objectives

List Pods and observe their states.

Describe a Pod.

Read container logs.

Identify common failure states.

Theory

Kubernetes reports Pod phases such as Pending, Running, Succeeded, Failed and Unknown. Container waiting reasons can include ErrImagePull, ImagePullBackOff or CrashLoopBackOff. `kubectl describe` provides details and events; `kubectl logs` displays container output. For a multi-container Pod, specify the container with `-c`.

Requirements / Prerequisites

Running Kubernetes cluster and kubectl.

A Pod to inspect; create the sample Pod below if none is provided.

Procedure

List Pods in the current namespace.

Create a test Pod using the YAML below if required.

Run `kubectl get pods -o wide`.

Describe the Pod and inspect the Events section.

Read its logs.

For a deliberate image-pull failure demonstration, create a Pod using a deliberately invalid image tag, inspect the state and events, then delete it.

Correct the image and redeploy if the instructor asks for recovery.

Commands

kubectl get pods
kubectl get pods -o wide
kubectl describe pod nginx-pod
kubectl logs nginx-pod

# For a Pod with multiple containers:
kubectl logs <pod-name> -c <container-name>

# Watch status changes:
kubectl get pods -w

# Cleanup:
kubectl delete pod nginx-pod

Configuration / Program

# Example faulty Pod for observing ImagePullBackOff
apiVersion: v1
kind: Pod
metadata:
  name: faulty-pod
spec:
  containers:
    - name: web
      image: nginx:tag-that-does-not-exist

Expected Result

`kubectl get pods` shows the Pod phase and readiness. `kubectl describe` shows container state, reason and events. `kubectl logs` shows application output when the container has produced logs.

Common Errors and Fixes

ImagePullBackOff: check image name/tag and registry access.

CrashLoopBackOff: inspect current and previous logs using `kubectl logs <pod> --previous` and check the application command/configuration.

Pending: inspect scheduling events, resource requests and node availability.

CreateContainerConfigError: check referenced ConfigMaps, Secrets, volumes and environment settings.

Viva Questions with Answers

Q. What does kubectl get pods show?

Ans. Pod names, readiness, status, restart count and age.

Q. What does kubectl describe pod do?

Ans. Shows detailed Pod information, container state and recent events.

Q. What is CrashLoopBackOff?

Ans. A container repeatedly starts, exits and is restarted with increasing delay.

Q. What is ImagePullBackOff?

Ans. Kubernetes cannot pull the specified container image and is retrying.

Q. How do you view previous container logs?

Ans. Use `kubectl logs <pod-name> --previous`.


DevOps Practical Manual  |  Page 

R-Q1. Inspect container logs, ports, volumes and lifecycle stages

SET-R Q1  |  Difficulty: Easy

Aim

Inspect a Docker container's logs, port mapping, mounted volumes and lifecycle states.

Objectives

Run a container with a published port.

Inspect logs and port mappings.

Mount a volume and inspect it.

Observe container lifecycle.

Theory

Docker containers have states such as created, running, paused, restarting, exited and dead. Logs show the container's standard output/error. Port publishing maps a host port to a container port. A volume provides persistent storage independent of a container's writable layer. A bind mount maps a host path into the container.

Requirements / Prerequisites

Docker Desktop running.

Git Bash or PowerShell.

A web browser for testing nginx.

Procedure

Pull nginx:alpine.

Run it in detached mode and publish host port 8081 to container port 80.

Open localhost:8081 in a browser.

Inspect the container status, logs, ports and configuration.

Create a named volume and run a second container mounting it at /data.

Inspect the volume.

Stop and remove the containers and remove the volume when no longer needed.

Commands

docker pull nginx:alpine
docker run -d --name webinspect -p 8081:80 nginx:alpine
docker ps
docker logs webinspect
docker port webinspect
docker inspect webinspect

# Named volume example
docker volume create mydata
docker run -d --name volume-demo -v mydata:/data nginx:alpine
docker inspect volume-demo
docker volume inspect mydata

# Lifecycle and cleanup
docker stop webinspect volume-demo
docker ps -a
docker rm webinspect volume-demo
docker volume rm mydata

Expected Result

The nginx page opens at http://localhost:8081. `docker logs`, `docker port` and `docker inspect` show container details. The named volume appears in `docker volume ls` and its inspect output shows its mount information.

Common Errors and Fixes

If port 8081 is already in use, choose another host port, such as 8082.

If the page does not load, check `docker ps` and the port mapping.

A volume cannot be removed while a container is using it; remove the container first.

Logs may be minimal until requests are made to the nginx server.

Viva Questions with Answers

Q. What are container logs?

Ans. The standard output and error messages produced by a container.

Q. What does -p 8081:80 mean?

Ans. It maps host port 8081 to container port 80.

Q. What is a Docker volume?

Ans. Persistent storage managed by Docker and usable by containers.

Q. What does docker inspect show?

Ans. Detailed low-level information about a Docker object.

Q. Name common container states.

Ans. Created, running, paused, restarting, exited and dead.


DevOps Practical Manual  |  Page 

S-Q1. Build and tag Docker images and run containers using custom ports

SET-S Q1  |  Difficulty: Easy

Aim

Build a Docker image, assign a tag and run a container with a custom host port.

Objectives

Build an image from a Dockerfile.

Tag the image.

Run a container with custom port mapping.

Verify the application.

Theory

An image tag identifies a particular image version, such as myweb:v1. The `docker build -t` option assigns a name and tag during build. Port mapping uses `-p hostPort:containerPort` to publish a container service on a host port.

Requirements / Prerequisites

Docker Desktop running.

A Dockerfile and application file; the Python example below is sufficient.

Procedure

Create a project folder and app.py.

Create the Dockerfile below.

Build the image with a version tag.

Optionally add a second tag to the same image.

Run the container and map a host port to the application's port. For this Python HTTP example, the app listens on 8000.

Open the host URL in a browser.

Stop and remove the container.

Commands

mkdir PortTagDemo
cd PortTagDemo
# Create app.py and Dockerfile using VS Code
docker build -t portdemo:v1 .
docker tag portdemo:v1 portdemo:latest
docker images
docker run -d --name portdemo-container -p 8085:8000 portdemo:v1
docker ps
# Open http://localhost:8085
docker logs portdemo-container
docker rm -f portdemo-container

Configuration / Program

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

Expected Result

`docker images` shows portdemo with v1 and latest tags. `docker ps` shows host port 8085 mapped to container port 8000. Visiting http://localhost:8085 displays a directory listing or the app.py file.

Common Errors and Fixes

The app must listen on 0.0.0.0 inside the container, not only 127.0.0.1.

If host port 8085 is busy, use another host port.

EXPOSE documents the container port; it does not publish the port by itself. Use `-p` when running.

Run the build command from the directory containing the Dockerfile.

Viva Questions with Answers

Q. What is a Docker tag?

Ans. A label used to identify a particular image version.

Q. What does docker build -t do?

Ans. Builds an image and assigns a name/tag.

Q. What does docker tag do?

Ans. Creates another tag/reference for an existing image.

Q. What is port mapping?

Ans. Connecting a host port to a port inside a container.

Q. Does EXPOSE publish a port?

Ans. No. It documents the intended container port; `-p` publishes it on the host.


DevOps Practical Manual  |  Page 

S-Q2. Create files and perform add, commit, log and revert operations

SET-S Q2  |  Difficulty: Very Easy

Aim

Create a file and use Git to stage, commit, inspect history and revert a commit.

Objectives

Create and track a file.

Stage and commit changes.

View commit history.

Undo a commit using git revert.

Theory

Git records snapshots through commits. `git add` stages changes, `git commit` records the staged snapshot, and `git log` displays history. `git revert` creates a new commit that applies the inverse of an earlier commit; it preserves the original history.

Requirements / Prerequisites

Git installed and configured.

A local Git repository.

Procedure

Create or open a practice repository.

Create file1.txt with initial content.

Check status and stage the file.

Commit it.

View the commit history.

Append another line to the file, stage and commit it.

Run `git revert HEAD` and save/close the commit-message editor if it opens.

View history again and verify that the revert commit appears above the commit it reverses.

Commands

mkdir GitPractical
cd GitPractical
git init
echo Hello Git > file1.txt
git status
git add file1.txt
git commit -m "First commit"
git log --oneline

echo Welcome to Git >> file1.txt
git add file1.txt
git commit -m "Second commit"
git log --oneline

git revert HEAD
git log --oneline

Expected Result

The final history contains three entries: the revert commit, the second commit and the first commit. The content added by the second commit is undone in the working file.

Common Errors and Fixes

If Git opens Vim for the revert message, press Esc, type `:wq` and press Enter to save and exit.

If Git reports an identity error, configure user.name and user.email.

A warning that LF will be replaced by CRLF is a common Windows line-ending notice and usually does not indicate failure.

Viva Questions with Answers

Q. What does git add do?

Ans. Stages selected file changes.

Q. What does git commit do?

Ans. Records staged changes in repository history.

Q. What does git log --oneline do?

Ans. Displays a compact one-line view of commit history.

Q. What is HEAD?

Ans. A reference to the currently checked-out commit.

Q. Does git revert delete the original commit?

Ans. No. It adds a new commit that reverses the earlier changes.


DevOps Practical Manual  |  Page 

T-Q2. Implement a basic rollback or redeployment strategy and analyze pipeline logs

SET-T Q2  |  Difficulty: Medium

Aim

Demonstrate a basic rollback by redeploying a previously known-good application version and inspect pipeline logs.

Objectives

Understand deployment versions.

Deploy an initial version.

Deploy a newer version.

Roll back to the earlier version and inspect logs.

Theory

A rollback restores a previously working version after a faulty release. In Kubernetes, Deployments keep rollout history and support `kubectl rollout undo`. In a CI/CD pipeline, logs help identify which stage failed. This practical demonstrates a simple Kubernetes rollback; the same idea can be implemented by redeploying a previous image tag in a pipeline.

Requirements / Prerequisites

Kubernetes cluster and kubectl.

A Deployment with at least two revisions.

Procedure

Create a Deployment using nginx:1.25-alpine.

Wait until its rollout completes.

Update the Deployment image to nginx:1.26-alpine.

Check rollout status and history.

Roll back to the previous revision.

Check the current image and rollout status.

Inspect Pod details and events.

Review the command output as deployment logs and note the update and rollback results.

Commands

kubectl create deployment rollback-demo --image=nginx:1.25-alpine
kubectl rollout status deployment/rollback-demo

# Update to a new version
kubectl set image deployment/rollback-demo nginx=nginx:1.26-alpine
kubectl rollout status deployment/rollback-demo

# Inspect history and roll back
kubectl rollout history deployment/rollback-demo
kubectl rollout undo deployment/rollback-demo
kubectl rollout status deployment/rollback-demo

# Verify and clean up
kubectl get deployment rollback-demo -o wide
kubectl describe deployment rollback-demo
kubectl delete deployment rollback-demo

Expected Result

The first rollout completes, the image update creates a new revision, and `kubectl rollout undo` restores the previous revision. Rollout status reports successfully rolled out.

Common Errors and Fixes

If the rollout fails to pull the image, inspect Pod events and image name/tag.

If there is only one revision, perform a successful image update before attempting rollback.

Use `kubectl rollout history` to confirm available revisions.

In a Jenkins pipeline, inspect Console Output and identify the first failing stage rather than only the final error.

Viva Questions with Answers

Q. What is rollback?

Ans. Returning an application to a previously working version.

Q. What is redeployment?

Ans. Deploying an application version again to an environment.

Q. What does kubectl rollout undo do?

Ans. Reverts a Deployment to a previous rollout revision.

Q. What is a pipeline log?

Ans. The record of commands, output and errors produced during pipeline execution.

Q. Why use image tags?

Ans. They identify application versions and make controlled deployment/rollback easier.


DevOps Practical Manual  |  Page 

V-Q1. Create a Jenkins pipeline script for build and test stages

SET-V Q1  |  Difficulty: Easy–Medium

Aim

Create and execute a Jenkins Pipeline with separate Build and Test stages.

Objectives

Create a Pipeline job.

Write a Declarative Pipeline.

Run the job.

Inspect stage and console results.

Theory

Jenkins Pipeline represents a build process as code. Declarative syntax uses `pipeline`, `agent`, `stages`, `stage` and `steps`. Keeping the Jenkinsfile in source control makes the pipeline repeatable and reviewable.

Requirements / Prerequisites

Working Jenkins instance.

Permission to create a Pipeline job.

Procedure

Open Jenkins and select New Item.

Enter a job name, choose Pipeline and select OK.

In the Pipeline script area, paste the script below.

Save and choose Build Now.

Open the build and inspect Stage View and Console Output.

Configuration / Program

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

Expected Result

The pipeline runs Build and Test stages and finishes with SUCCESS.

Common Errors and Fixes

Check syntax and matching braces if the pipeline fails to parse.

Ensure an agent/executor is available.

If using actual build commands, ensure the required build tool is installed on the agent.

Viva Questions with Answers

Q. What is Jenkins?

Ans. Jenkins is an automation server commonly used to automate build, test and deployment tasks.

Q. What is a pipeline?

Ans. A pipeline is a sequence of automated stages that deliver software.

Q. What is a Jenkinsfile?

Ans. A text file that defines a Jenkins Pipeline, usually stored with the project source.

Q. What is an agent?

Ans. A machine or execution environment where pipeline steps run.

Q. What is a stage?

Ans. A logical section of a pipeline, such as Build or Test.


DevOps Practical Manual  |  Page 

V-Q2. Create, start, stop and remove containers; manage Docker images

SET-V Q2  |  Difficulty: Easy

Aim

Demonstrate Docker image management and the full basic container lifecycle.

Objectives

Pull and list images.

Create and start a container.

Inspect running and stopped containers.

Stop, remove and clean up the image.

Theory

Images are templates and containers are runnable instances. Docker commands manage image downloads, container creation, execution, stopping and deletion. A container can be created separately from starting it, allowing the lifecycle to be observed step by step.

Requirements / Prerequisites

Docker Desktop running.

Terminal with Docker CLI available.

Procedure

Verify Docker is running.

Pull nginx:alpine.

Create a named container without starting it.

Start it and inspect running containers.

View logs.

Stop the container and inspect all containers.

Remove the container and then remove the image.

Commands

# List local images
docker images

# Pull a small image
docker pull nginx:alpine

# Create a container
docker create --name webdemo nginx:alpine

# Start and inspect it
docker start webdemo
docker ps
docker ps -a

# View logs
docker logs webdemo

# Stop, restart and remove
docker stop webdemo
docker start webdemo
docker rm -f webdemo

# Remove image (only after containers using it are removed)
docker rmi nginx:alpine

Expected Result

The container moves from created to running to exited and is then removed. The image is removed after the container is deleted.

Common Errors and Fixes

Start Docker Desktop if the daemon cannot be reached.

Remove the container before removing the image.

Use `docker ps -a` to find stopped containers.

Viva Questions with Answers

Q. What is Docker?

Ans. Docker is a platform for packaging and running applications in containers.

Q. What is an image?

Ans. An image is a read-only template used to create containers.

Q. What is a container?

Ans. A container is a runnable instance of an image.

Q. Difference between docker stop and docker rm?

Ans. stop stops a running container; rm removes a stopped container. `docker rm -f` force-removes a running container.

Q. What does docker ps show?

Ans. It lists running containers; `docker ps -a` lists all containers, including stopped ones.


DevOps Practical Manual  |  Page 

Final Quick-Revision Sheet

Task

Remember these commands / concepts

Git setup

git --version; git config --global; git init; git status

Git file workflow

git add; git commit -m; git log --oneline; git revert HEAD

Git branches

git branch; git switch -c; git switch; git merge; resolve markers; git add; git commit

Docker images

docker pull; docker images; docker build -t; docker tag; docker rmi

Docker containers

docker create; docker run; docker start; docker ps; docker stop; docker rm

Docker inspection

docker logs; docker port; docker inspect; docker volume ls; docker volume inspect

Docker ports

-p HOST_PORT:CONTAINER_PORT

Dockerfile

FROM; WORKDIR; COPY; RUN; EXPOSE; CMD

Jenkins

New Item; Freestyle/Pipeline; SCM Git; Build Now; Console Output

Jenkins triggers

Webhook or Poll SCM; push a commit; inspect Build History

Maven

mvn clean; mvn compile; mvn test; mvn package; mvn install

Kubernetes

kubectl apply -f; get pods; describe pod; logs; get services; delete -f

Kubernetes scaling

kubectl scale deployment NAME --replicas=N; HPA needs metrics support

Kubernetes rollback

kubectl rollout history; kubectl rollout undo; kubectl rollout status

Important Exam Reminders

Read the exact practical question and demonstrate the requested operation; do not assume that a similar practical is identical.

Show the commands and verify the result with a status/list/describe/log command.

For Git, confirm which folder is the repository before running commands.

For Docker, verify that Docker Desktop is running before building or running containers.

For Kubernetes, check the active context and namespace before creating or deleting resources.

For Jenkins, take care to select the correct job type (Freestyle or Pipeline) and inspect Console Output.

For cloud work, use only the lab-approved account and clean up billable resources after the demonstration.

Use sample credentials in screenshots and never expose real tokens or cloud keys.

Useful Official Documentation

Git documentation: https://git-scm.com/doc

Docker documentation: https://docs.docker.com/

Kubernetes documentation: https://kubernetes.io/docs/

Jenkins documentation: https://www.jenkins.io/doc/

Apache Maven documentation: https://maven.apache.org/guides/

Gradle documentation: https://docs.gradle.org/current/userguide/userguide.html

DevOps Practical Manual  |  Page 