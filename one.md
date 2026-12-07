DEVOPS LAB
PRACTICAL HANDBOOK
ONE EASIER OPTION FROM EACH SET
Detailed, beginner-friendly procedures • Commands • Verification • Troubleshooting • Viva answers


Coverage	Selected practical
Set A	Git install, configure, initialize repository and check status
Set B	Docker image and container lifecycle
Set C	Write and build a basic Dockerfile
Set D	Jenkins Freestyle job with Git integration
Set E	Automatic Jenkins build trigger using Poll SCM
Set P	Maven installation and build lifecycle
Set Q	Inspect Kubernetes Pod logs and troubleshoot
Set R	Deploy a basic Kubernetes Pod using YAML
Set S	Git add, commit, log and revert
Set T	Git branches, merge and resolve a simple conflict
Set V	Docker image/container lifecycle (same practical as Set B)

Selection note: This handbook chooses one comparatively straightforward alternative for every set in the supplied assignment list. Set V repeats the Docker practical selected for Set B, so it is covered in that section rather than duplicated. The Jenkins trigger practical uses Poll SCM as the simplest commit-detection demonstration; a webhook can be used if your instructor specifically requires it.
Student: __________________________________________
Class / Roll No.: __________________________________
Academic Year: ____________________________________
 
How to Use This Handbook
•	Prepare the selected practicals in the order shown. The commands are written for Windows with Git Bash unless stated otherwise.
•	Use your own name and email in Git configuration. The sample email is only a placeholder.
•	Run commands from the correct project folder. If a command says a file or folder is missing, check your current directory with pwd (Git Bash) or cd (PowerShell).
•	Keep Docker Desktop running before Docker commands. Keep Jenkins running and signed in before Jenkins practicals.
•	For Kubernetes tasks, use the cluster provided by your college. Minikube is one possible local cluster; do not assume it is installed on every lab computer.
•	Do not paste real passwords, Git tokens or cloud credentials into source files or screenshots.
•	After each practical, verify the result with a status, list, logs or console-output command. Clean up only the resources created for the exercise.
Quick Tool Check
Tool	Check command	Expected indication
Git	git --version	Git version is printed
Docker	docker --version	Docker version is printed
Docker Engine	docker info	Server details appear without daemon error
Java JDK	java -version	Java version is printed
Maven	mvn -version	Maven and Java versions are printed
kubectl	kubectl version --client	Client version is printed
Minikube (if used)	minikube status	Cluster components are running

SET-A – Install and Configure Git; Initialize a Repository
Selected: SET-A Q1  |  Easier than creating a Jenkins pipeline
1. Aim
Install Git, configure the user's identity, initialize a local repository and inspect its status.
2. Objectives
•	Confirm Git is installed.
•	Set the global username and email used in commit metadata.
•	Create a project folder and initialize it as a repository.
•	Use git status to understand the working-tree state.
3. Theory
Git is a distributed version control system. It records changes to files over time so a developer can review earlier versions and work with others. A repository is the project folder whose history is tracked by Git. The git init command creates the hidden .git directory and turns the current folder into a repository. Git uses the configured user.name and user.email when creating commits. The git status command reports whether files are untracked, modified or staged. At this stage, before adding files or creating commits, Git normally reports that there are no commits yet and the working tree is clean.
4. Requirements / Prerequisites
•	Windows with Git for Windows installed.
•	Git Bash, PowerShell or VS Code terminal.
•	A name and email address to use as the Git commit identity.
5. Step-by-step Procedure
1.	Open Git Bash from the Start menu.
2.	Check Git installation with git --version. If the command is not found, install Git for Windows and reopen the terminal.
3.	Configure a username and email. Replace the sample values with your own chosen identity.
4.	Verify the configuration values.
5.	Create a folder named GitPractical and move into it.
6.	Initialize the repository.
7.	Run git status and read the message displayed.
6. Commands / Configuration
git --version

git config --global user.name "Your Name"
git config --global user.email "you@example.com"

git config --list

mkdir GitPractical
cd GitPractical

git init
git status
7. Explanation of Important Commands
Command / term	Meaning
git --version	Displays the installed Git version.
git config --global user.name	Sets the name used in commits for all repositories of this user.
git config --global user.email	Sets the email used in commit metadata.
git config --list	Displays the active Git configuration values.
mkdir	Creates a new directory.
cd	Changes the current directory.
git init	Initializes a Git repository in the current directory.
git status	Displays the state of the working tree and staging area.

8. Expected Result and Verification
•	Git prints a version number.
•	The configuration list contains the username and email you entered.
•	git init prints a message that an empty repository was initialized.
•	git status identifies the current branch and indicates that there are no commits yet. The exact branch name may be main or master.
9. Common Errors and Solutions
Problem	What to check / solution
git is not recognized	Install Git for Windows, close the terminal and open Git Bash again.
Wrong username or email	Run the relevant git config --global command again with the correct value.
Repository initialized in the wrong folder	Run pwd to check the current directory; navigate to the intended project folder before git init.
Branch name differs from a textbook	main and master are both possible defaults. Follow the branch name used by your lab.

10. Viva Questions with Answers
Q. What is Git? Ans. A distributed version control system used to track changes in files.
Q. What is GitHub? Ans. An online platform for hosting Git repositories and collaborating. Git and GitHub are different things.
Q. What does git init do? Ans. It initializes a new local Git repository by creating a .git directory.
Q. What is git status? Ans. It shows the state of the working tree and staging area.
Q. What is a commit? Ans. A saved snapshot of the staged changes in the repository history.
Q. Why configure user.name and user.email? Ans. Git stores this identity in commit metadata.
11. What to Show in the Practical Record
•	Screenshot of git --version.
•	Screenshot of git config --list with personal details hidden if desired.
•	Terminal output of git init and git status.
SET-B – Manage Docker Images and Container Lifecycle
Selected: SET-B Q1  |  Also covers SET-V Q2
1. Aim
Download a Docker image, create and start a container, inspect it, stop it and remove the container and image.
2. Objectives
•	Understand the difference between an image and a container.
•	Pull an image from Docker Hub.
•	Create, start, list, inspect, stop and remove a container.
•	Remove an image after the container is removed.
3. Theory
A Docker image is a read-only template containing an application and the files needed to run it. A container is a runnable instance of an image. Images are commonly downloaded from a registry such as Docker Hub. The lifecycle demonstrated here is: pull image, create container, start container, inspect or view logs, stop container and remove container. The nginx:alpine image is used because it is a small web-server image. A container can be stopped and started again until it is removed.
4. Requirements / Prerequisites
•	Docker Desktop installed and running.
•	Git Bash, PowerShell or VS Code terminal.
•	Internet connection for the first image download.
5. Step-by-step Procedure
8.	Open Docker Desktop and wait until its engine is ready.
9.	Open a terminal and verify Docker using docker version.
10.	List images already stored locally.
11.	Download the nginx:alpine image.
12.	Create a container named webdemo from that image.
13.	Start the container and list running containers.
14.	List all containers, including stopped containers.
15.	View the container logs.
16.	Stop the container and confirm that it is no longer listed by docker ps.
17.	Remove the container. Remove the image only after the container has been removed.
6. Commands / Configuration
docker version
docker images

docker pull nginx:alpine

docker create --name webdemo nginx:alpine
docker start webdemo

docker ps
docker ps -a
docker logs webdemo

docker stop webdemo
docker ps -a

docker rm webdemo
docker rmi nginx:alpine
7. Explanation of Important Commands
Command / term	Meaning
docker version	Checks that the Docker client can communicate with the Docker Engine.
docker images	Lists images stored on the computer.
docker pull nginx:alpine	Downloads the Nginx image with the alpine tag.
docker create	Creates a container but does not start it.
docker start	Starts an existing stopped container.
docker ps	Lists running containers only.
docker ps -a	Lists all containers, including stopped ones.
docker logs	Displays output produced by the container.
docker stop	Gracefully stops a running container.
docker rm	Removes a container.
docker rmi	Removes a local image. Containers using the image may need to be removed first.

8. Expected Result and Verification
•	The nginx:alpine image appears in docker images.
•	The webdemo container appears in docker ps while running.
•	After docker stop, it disappears from docker ps but remains visible in docker ps -a with an exited status.
•	After docker rm, the container no longer appears in docker ps -a.
•	After docker rmi, the image no longer appears in docker images.
9. Common Errors and Solutions
Problem	What to check / solution
Cannot connect to the Docker daemon	Start Docker Desktop and wait for the engine to finish starting.
Container name is already in use	Run docker ps -a and remove the old webdemo container, or choose a different name.
Image is being used by a container	Remove the related container before removing the image.
Image pull fails	Check internet access and try the pull command again.
docker ps shows no container	Check docker ps -a; the container may have exited or may not have started.

10. Viva Questions with Answers
Q. What is Docker? Ans. A platform used to package and run applications in containers.
Q. What is a Docker image? Ans. A read-only template used to create containers.
Q. What is a container? Ans. A runnable instance of a Docker image.
Q. What is Docker Hub? Ans. A registry where Docker images can be stored and downloaded.
Q. Difference between docker ps and docker ps -a? Ans. docker ps lists running containers; -a lists all containers.
Q. What does docker stop do? Ans. It asks a running container to stop gracefully.
Q. Can a stopped container be started again? Ans. Yes, as long as it has not been removed.
Q. What is nginx? Ans. A web server and reverse proxy; it is used here as a simple container example.
11. What to Show in the Practical Record
•	Output of docker images before and after pull.
•	Output of docker ps and docker ps -a.
•	Output showing the container stopped and then removed.
•	Output showing the image removed.
SET-C – Write a Basic Dockerfile
Selected: SET-C Q2  |  Easier to demonstrate than resolving a Git merge conflict
1. Aim
Create a simple web page, write a Dockerfile, build an image and run the application in a container.
2. Objectives
•	Understand the purpose of a Dockerfile.
•	Create a small application file.
•	Write instructions to build a Docker image.
•	Build and run the image, then verify the application in a browser.
3. Theory
A Dockerfile is a text file containing instructions used by Docker to build an image. FROM selects a base image. WORKDIR sets the working directory inside the image. COPY copies files from the build context into the image. EXPOSE documents the port the application is expected to use; it does not publish the port on the host. CMD provides the default command when a container starts. In this practical, the official Nginx image serves a simple HTML page. The browser accesses the container through a published port.
4. Requirements / Prerequisites
•	Docker Desktop running.
•	VS Code or another text editor.
•	Git Bash or VS Code terminal.
•	Internet access to download nginx:alpine if it is not already available.
5. Step-by-step Procedure
18.	Create a folder named DockerfilePractical and open it in VS Code.
19.	Create a file named index.html in that folder. Add a simple heading and save it.
20.	Create another file named exactly Dockerfile, with no .txt extension.
21.	Add the Dockerfile instructions shown below and save the file.
22.	Open a terminal in the DockerfilePractical folder. Confirm the files are present using ls.
23.	Build the image and give it the name my-web-app with tag v1.
24.	Run a container and map host port 8082 to container port 80.
25.	Open http://localhost:8082 in a browser. The page should show your heading.
26.	Stop and remove the container when finished.
6. Commands / Configuration
# Dockerfile
FROM nginx:alpine
WORKDIR /usr/share/nginx/html
COPY index.html .
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

# Build and run (execute these in the folder containing Dockerfile)
docker build -t my-web-app:v1 .
docker run -d --name my-web-container -p 8082:80 my-web-app:v1

# Verify and clean up
docker ps
docker logs my-web-container
docker stop my-web-container
docker rm my-web-container
7. Explanation of Important Commands
Command / term	Meaning
FROM nginx:alpine	Uses the lightweight Nginx image as the base image.
WORKDIR	Sets the working directory inside the image.
COPY index.html .	Copies the local HTML file into the current working directory inside the image.
EXPOSE 80	Documents that the web server listens on container port 80. It does not publish the port.
CMD	Sets the default command to run when the container starts.
docker build -t my-web-app:v1 .	Builds an image from the Dockerfile in the current folder and assigns a name and tag.
docker run -d	Creates and starts a container in the background.
-p 8082:80	Maps host port 8082 to container port 80.

8. Expected Result and Verification
•	The image my-web-app:v1 appears in docker images.
•	The container appears in docker ps with a port mapping similar to 0.0.0.0:8082->80/tcp.
•	The browser displays the HTML heading at localhost:8082.
•	After cleanup, the container is no longer listed as running.
9. Common Errors and Solutions
Problem	What to check / solution
Dockerfile not found	Make sure the terminal is in the folder containing the file and that its name is exactly Dockerfile.
Image build fails at COPY	Check that index.html exists in the same build folder and spelling/capitalization match.
Port is already allocated	Use another host port such as 8083 and open localhost:8083.
Browser cannot open the page	Check docker ps, confirm the container is running and verify the host port mapping.
Page shows the Nginx default page	Check that COPY copied your index.html into /usr/share/nginx/html and rebuild the image.

10. Viva Questions with Answers
Q. What is a Dockerfile? Ans. A text file containing instructions for building a Docker image.
Q. What does FROM mean? Ans. It selects the base image.
Q. What does COPY do? Ans. It copies files from the build context into the image.
Q. What is WORKDIR? Ans. The working directory used by later Dockerfile instructions.
Q. Does EXPOSE publish a port? Ans. No. It documents the intended container port; -p publishes a host port.
Q. What does docker build do? Ans. It builds an image from a Dockerfile and build context.
Q. What does -d mean? Ans. It runs the container in detached mode in the background.
11. What to Show in the Practical Record
•	Screenshot of index.html and Dockerfile in VS Code.
•	Successful docker build output.
•	docker ps showing the port mapping.
•	Browser showing the custom page.
SET-D – Create a Jenkins Freestyle Job and Connect a Git Repository
Selected: SET-D Q2  |  Easier to demonstrate than load distribution and auto-scaling
1. Aim
Create a basic Jenkins Freestyle project, connect it to a Git repository and run a build manually.
2. Objectives
•	Understand Jenkins and Freestyle projects.
•	Create a Freestyle job.
•	Configure source-code management using Git.
•	Add a simple build step and run it manually.
•	Inspect the build result and Console Output.
3. Theory
Jenkins is an automation server used to automate software build, test and deployment tasks. A Freestyle project is a basic Jenkins job configured through the web interface. Source Code Management (SCM) tells Jenkins where the project source code is stored. When Git is configured, Jenkins checks out the repository before running build steps. A build can be started manually using Build Now. Console Output displays the commands and messages produced during the build. The example uses a public Git repository URL; if your instructor provides a repository, use that URL instead.
4. Requirements / Prerequisites
•	A working Jenkins server and browser access.
•	Permission to create a job.
•	Git installed on the Jenkins controller/agent that runs the job.
•	A reachable Git repository URL. Public repository recommended for a first demonstration.
5. Step-by-step Procedure
27.	Open Jenkins in a browser and sign in.
28.	Select New Item from the Jenkins dashboard.
29.	Enter a job name such as Git-Freestyle-Demo, select Freestyle project and press OK.
30.	In Source Code Management, select Git.
31.	Paste the repository URL supplied by your instructor. For a public repository, credentials can normally remain none.
32.	If the repository has a specific branch, enter that branch. Otherwise keep the default branch setting used by your lab.
33.	Find the Build Steps section and select Execute shell (Linux agent) or Execute Windows batch command (Windows agent). Use the appropriate simple commands below.
34.	Save the job.
35.	Select Build Now. Open the new build number and choose Console Output.
36.	Confirm that Jenkins checked out the repository and printed the build messages.
6. Commands / Configuration
# For a Linux Jenkins agent: Build Steps > Execute shell
echo "Starting build"
pwd
ls
echo "Build completed"

# For a Windows Jenkins agent: Build Steps > Execute Windows batch command
echo Starting build
cd
dir
echo Build completed
7. Explanation of Important Commands
Command / term	Meaning
New Item	Starts the process of creating a Jenkins job.
Freestyle project	A job type configured through Jenkins web-interface sections.
Source Code Management (Git)	Configures the repository Jenkins should clone or fetch.
Repository URL	The address of the Git repository.
Branch Specifier	Specifies which branch Jenkins should check out.
Build Now	Manually queues a new build.
Console Output	Shows checkout and build-step messages for a particular build.

8. Expected Result and Verification
•	The new job appears on the Jenkins dashboard.
•	The job's build history shows a new build number.
•	The build result is SUCCESS if checkout and build steps complete without errors.
•	Console Output shows the repository checkout and the echo messages.
9. Common Errors and Solutions
Problem	What to check / solution
Git option is unavailable	Check whether the Jenkins Git plugin is installed and restart/reload Jenkins if required.
Repository checkout fails	Check the repository URL, network access, branch name and credentials for a private repository.
Build step is not executed	Check that the correct build-step type was selected for the agent operating system.
Permission denied	Check the Jenkins agent's permissions and whether the repository is accessible.
Build remains queued	Check that an executor/agent is online and available.

10. Viva Questions with Answers
Q. What is Jenkins? Ans. An automation server used for continuous integration and delivery tasks.
Q. What is a Freestyle project? Ans. A basic Jenkins job configured through the web interface.
Q. What is SCM? Ans. Source Code Management; it identifies where source code is stored and managed.
Q. What is Git? Ans. A distributed version control system.
Q. What does Build Now do? Ans. It manually starts a Jenkins build.
Q. What is Console Output? Ans. The log showing what happened during a build.
Q. What is a Jenkins plugin? Ans. An extension that adds functionality to Jenkins.
11. What to Show in the Practical Record
•	Screenshot of the configured Freestyle job.
•	Screenshot of the build history with SUCCESS.
•	Console Output showing checkout and build-step messages.
SET-E – Configure an Automatic Jenkins Build Trigger on Code Changes
Selected: SET-E Q1  |  Uses Poll SCM as a simple commit-detection method
1. Aim
Configure a Jenkins job to periodically check a Git repository for changes and start a build when a new commit is detected.
2. Objectives
•	Understand automatic build triggering.
•	Connect a Jenkins job to a Git repository.
•	Configure Poll SCM.
•	Make a small repository change and observe a triggered build.
•	Read build results and Console Output.
3. Theory
A build trigger defines when Jenkins should start a job. Poll SCM makes Jenkins check the configured source repository at scheduled intervals. If Jenkins detects a new commit since the previous checkout, it starts a build. The schedule is written using cron-style fields. For example, H/5 * * * * asks Jenkins to poll approximately every five minutes, with H distributing the exact minute. Poll SCM is easy to demonstrate without configuring an external webhook. A webhook is another approach in which the Git hosting service notifies Jenkins when a push occurs. Polling is not instantaneous; the build begins after Jenkins detects the new commit.
4. Requirements / Prerequisites
•	Jenkins server with Git plugin installed.
•	A Git repository that Jenkins can read.
•	Permission to edit the Jenkins job.
•	Ability to push a new commit to the repository, or access to a repository that can be changed.
5. Step-by-step Procedure
37.	Open the Freestyle job created for Set D, or create a new Freestyle job.
38.	Confirm that Source Code Management is set to Git and the correct repository URL and branch are entered.
39.	Find Build Triggers and select Poll SCM.
40.	Enter the schedule H/5 * * * * and save the job. For an exam demonstration, your instructor may allow a shorter schedule.
41.	Make a small change in the Git repository, commit it and push it to the configured branch.
42.	Wait for the next polling interval. Jenkins should detect the change and schedule a build.
43.	Open the new build number and inspect Console Output.
44.	Confirm the result is SUCCESS or read the error message if the build failed.
6. Commands / Configuration
# Jenkins > Job > Configure > Build Triggers
# Select: Poll SCM
# Schedule:
H/5 * * * *

# Example commands in your local Git repository
git status
git add .
git commit -m "Update demo file"
git push
7. Explanation of Important Commands
Command / term	Meaning
Build trigger	A condition or schedule that causes Jenkins to start a job.
Poll SCM	Periodically checks the repository for new changes.
H/5 * * * *	A Jenkins cron-style schedule that polls about every five minutes.
git add	Stages the changed file.
git commit	Creates a local commit.
git push	Uploads local commits to the remote repository.
Build History	Lists previous builds and their results.

8. Expected Result and Verification
•	The job configuration shows Poll SCM enabled with the schedule.
•	After a new commit is pushed, Jenkins detects it during a poll and starts a new build.
•	The build history shows a new build number.
•	Console Output shows the checkout and build messages. A successful build is marked SUCCESS.
9. Common Errors and Solutions
Problem	What to check / solution
No automatic build starts	Confirm that Poll SCM is enabled, the schedule is valid, the change was pushed to the correct branch and the polling interval has passed.
Jenkins cannot access the repository	Check repository URL, credentials and network access.
Commit exists locally but Jenkins sees no change	Run git push; a local commit alone is not visible to the remote repository.
Build fails after trigger	Open Console Output; the trigger may work correctly even if the build step itself fails.
Build does not start at the exact minute	Polling uses scheduled intervals and H can spread the polling time. Allow time for the next check.

10. Viva Questions with Answers
Q. What is CI? Ans. Continuous Integration; frequently integrating code changes and validating them through automated builds and tests.
Q. What is a build trigger? Ans. A setting that tells Jenkins when to start a job.
Q. What is Poll SCM? Ans. A Jenkins trigger that checks a source repository at scheduled intervals.
Q. What is a webhook? Ans. A message sent by an external service to notify Jenkins about an event such as a code push.
Q. What is the difference between Poll SCM and a webhook? Ans. Poll SCM checks periodically; a webhook sends a notification when an event occurs.
Q. Why use git push? Ans. It sends local commits to the remote repository so Jenkins can detect them.
Q. Where can a build result be checked? Ans. In the Jenkins job's build history and Console Output.
11. What to Show in the Practical Record
•	Screenshot of Poll SCM configuration.
•	Screenshot of the commit pushed to the repository.
•	Jenkins build history showing the automatically triggered build.
•	Console Output and final build status.
SET-P – Install Maven and Understand Its Build Lifecycle
Selected: SET-P Q1  |  Selected over deploying a Kubernetes Pod
1. Aim
Verify Java and Maven installation and demonstrate the common Maven build lifecycle phases.
2. Objectives
•	Understand Maven and its purpose.
•	Check Java and Maven installation.
•	Identify the main Maven lifecycle phases.
•	Run Maven lifecycle commands in a Java project.
•	Locate the generated build output.
3. Theory
Maven is a Java build automation and dependency-management tool. A Maven project normally contains a pom.xml file, called the Project Object Model. It describes project information, dependencies and build configuration. Maven uses a lifecycle made up of phases. Common phases include validate, compile, test, package, verify, install and deploy. Running a later phase also runs the earlier phases in that lifecycle up to the requested phase. For example, mvn package compiles the source, runs tests and packages the application when those steps are configured. The clean lifecycle removes generated output from a previous build.
4. Requirements / Prerequisites
•	A JDK installed (not only a JRE).
•	Apache Maven installed and added to PATH, or the project Maven Wrapper.
•	A Java Maven project containing pom.xml. If your lab provides a sample project, use it.
5. Step-by-step Procedure
45.	Open a terminal and run java -version to check Java.
46.	Run mvn -version to check Maven. If Maven is not installed, install it according to the lab's approved setup and add its bin folder to PATH.
47.	Open the folder containing the project's pom.xml file.
48.	Run mvn clean to remove old generated output.
49.	Run mvn validate to check that the project is valid.
50.	Run mvn compile to compile source code.
51.	Run mvn test to execute available tests.
52.	Run mvn package to create the distributable package.
53.	Inspect the target folder for the generated JAR or WAR file, depending on the project.
6. Commands / Configuration
java -version
mvn -version

# Run these commands from the project folder containing pom.xml
mvn clean
mvn validate
mvn compile
mvn test
mvn package

# Optional: install the built artifact in the local Maven repository
mvn install
7. Explanation of Important Commands
Command / term	Meaning
java -version	Displays the installed Java runtime/JDK version.
mvn -version	Displays Maven version and the Java installation Maven is using.
mvn clean	Removes generated output, usually the target directory.
mvn validate	Checks whether the project is valid and required information is available.
mvn compile	Compiles the main source code.
mvn test	Runs the project's tests.
mvn package	Packages compiled code into a distributable format such as JAR or WAR.
mvn install	Installs the built artifact into the local Maven repository for use by other local projects.

8. Expected Result and Verification
•	java -version prints a Java version.
•	mvn -version prints Maven and Java details.
•	The lifecycle commands finish successfully if the project and dependencies are valid.
•	After mvn package, a target folder normally contains the generated artifact.
•	Maven reports BUILD SUCCESS when the requested goal completes successfully.
9. Common Errors and Solutions
Problem	What to check / solution
mvn is not recognized	Install Maven, add its bin directory to PATH and reopen the terminal.
JAVA_HOME is missing or incorrect	Set JAVA_HOME to the JDK installation directory, not the bin subfolder.
pom.xml not found	Change to the project directory that contains pom.xml.
Compilation error	Read the compiler message and check source code and JDK compatibility.
Dependency download fails	Check internet/proxy settings and access to the configured Maven repository.

10. Viva Questions with Answers
Q. What is Maven? Ans. A Java build automation and dependency-management tool.
Q. What is pom.xml? Ans. The Project Object Model file that describes a Maven project.
Q. What is a Maven lifecycle? Ans. A sequence of build phases that Maven executes in order.
Q. What does mvn clean do? Ans. It removes generated build output, usually the target directory.
Q. What does mvn compile do? Ans. It compiles the main source code.
Q. What does mvn test do? Ans. It runs the project's tests.
Q. Difference between package and install? Ans. package creates the artifact; install also places it in the local Maven repository.
Q. What is a JAR? Ans. A Java Archive file used to package Java classes and resources.
11. What to Show in the Practical Record
•	Output of java -version and mvn -version.
•	The Maven commands executed in the project folder.
•	BUILD SUCCESS output.
•	Screenshot or listing of the target folder and generated artifact.
SET-Q – Inspect Kubernetes Pod Logs and Troubleshoot Pod Problems
Selected: SET-Q Q2  |  Basic inspection commands; use a lab cluster
1. Aim
Inspect a Pod's status and events, view its logs and identify common reasons why a Pod may fail to start.
2. Objectives
•	Check the Kubernetes context and available Pods.
•	Inspect a Pod using kubectl describe.
•	Read the Pod's logs.
•	Recognize common Pod states and troubleshooting clues.
3. Theory
Kubernetes runs containerized applications in a cluster. A Pod is the smallest deployable unit and contains one or more containers. kubectl is the command-line tool used to communicate with the Kubernetes API server. kubectl get pods displays Pod status. kubectl describe pod gives detailed information including conditions, container state and recent events. kubectl logs displays the output of a container. Common states include Pending, ContainerCreating, Running, Succeeded, Failed and CrashLoopBackOff. Events often explain scheduling, image-pull or startup problems. This practical focuses on inspection; it does not require deliberately breaking a working cluster.
4. Requirements / Prerequisites
•	A working Kubernetes cluster provided by the lab or Minikube.
•	kubectl installed and configured for that cluster.
•	At least one Pod in the selected namespace. If there are no Pods, ask the instructor for a sample Pod or use the Pod created in Set R.
5. Step-by-step Procedure
54.	Open a terminal and check the active Kubernetes context.
55.	List Pods in the current namespace.
56.	If the list is empty, use the Pod from Set R or the lab's sample Pod.
57.	Copy the exact Pod name from the output.
58.	Describe the Pod to view its configuration, status, conditions and events.
59.	View the Pod logs.
60.	If the Pod has multiple containers, list the container names from the describe output and specify the required container with -c.
61.	Use the status and events to explain whether the Pod is running or what caused a failure.
62.	Do not delete or restart shared lab resources unless your instructor asks you to.
6. Commands / Configuration
kubectl config current-context
kubectl get pods
kubectl get pods -o wide

# Replace POD_NAME with the actual name shown by get pods
kubectl describe pod POD_NAME
kubectl logs POD_NAME

# For a Pod with more than one container
kubectl describe pod POD_NAME
kubectl logs POD_NAME -c CONTAINER_NAME

# Optional: see recent namespace events
kubectl get events --sort-by=.metadata.creationTimestamp
7. Explanation of Important Commands
Command / term	Meaning
kubectl config current-context	Displays the cluster context currently selected.
kubectl get pods	Lists Pods in the current namespace.
-o wide	Displays additional information such as Pod IP and node.
kubectl describe pod	Displays detailed information, conditions, container states and events.
kubectl logs	Displays output from a container in a Pod.
-c CONTAINER_NAME	Selects a specific container when a Pod has multiple containers.
kubectl get events	Lists recent events that can help explain scheduling or startup problems.

8. Expected Result and Verification
•	kubectl get pods shows the Pod name and status.
•	kubectl describe pod shows details and recent events.
•	kubectl logs displays application output if the container has written logs.
•	A Running Pod should normally show Ready as 1/1 for a single-container Pod, though readiness depends on its configuration.
9. Common Errors and Solutions
Problem	What to check / solution
No resources found	Check the namespace with kubectl get pods -A, or use the Pod created for Set R.
Pod name not found	Copy the exact name from kubectl get pods; names may include generated suffixes.
No logs available	The container may not have started or may not have written output. Check describe and events.
CrashLoopBackOff	The container repeatedly exits. Inspect current/previous logs and the describe output; check command, configuration and dependencies.
ImagePullBackOff or ErrImagePull	Check the image name/tag, registry access and image-pull credentials.
Pending	Check describe output and events for scheduling issues, resource requests or node availability.

10. Viva Questions with Answers
Q. What is Kubernetes? Ans. An orchestration platform for deploying and managing containerized applications.
Q. What is a Pod? Ans. The smallest deployable unit in Kubernetes; it contains one or more containers.
Q. What does kubectl get pods do? Ans. Lists Pods in the selected namespace.
Q. What does kubectl describe pod do? Ans. Shows detailed Pod information, conditions and events.
Q. What does kubectl logs do? Ans. Displays the output written by a container.
Q. What is CrashLoopBackOff? Ans. A status indicating that a container repeatedly starts and then exits, so Kubernetes is backing off before restarting it.
Q. What is ImagePullBackOff? Ans. A status indicating Kubernetes cannot successfully pull the specified container image.
Q. What is a namespace? Ans. A way to organize and separate resources within a Kubernetes cluster.
11. What to Show in the Practical Record
•	Output of kubectl config current-context.
•	Output of kubectl get pods.
•	Output of kubectl describe pod for the selected Pod.
•	Output of kubectl logs and a short explanation of the Pod status.
SET-R – Deploy a Basic Kubernetes Pod Using a YAML File
Selected: SET-R Q2  |  Same practical is also SET-P Q2
1. Aim
Create a Kubernetes Pod manifest in YAML, apply it to the cluster, verify the Pod and delete it after the demonstration.
2. Objectives
•	Understand the purpose of a Pod.
•	Identify the main sections of a YAML manifest.
•	Create a Pod using kubectl apply -f.
•	Check Pod status, details and logs.
•	Delete the Pod after completing the practical.
3. Theory
A Pod is the smallest deployable unit in Kubernetes. It contains one or more containers that share the Pod network and can share storage. A YAML manifest describes the desired configuration of a Kubernetes resource. The main fields are apiVersion, kind, metadata and spec. apiVersion identifies the Kubernetes API version, kind identifies the resource type, metadata contains the resource name and labels, and spec describes the desired Pod configuration. kubectl apply -f reads the YAML file and creates or updates the resource. YAML indentation is important; use spaces consistently and avoid tabs.
4. Requirements / Prerequisites
•	A running Kubernetes cluster such as the college lab cluster or Minikube.
•	kubectl installed and connected to the cluster.
•	VS Code or another text editor.
5. Step-by-step Procedure
63.	Check that kubectl can communicate with the cluster using kubectl get nodes.
64.	Create a folder named K8sPodPractical and open it in VS Code.
65.	Create a file named pod.yaml.
66.	Enter the YAML configuration shown below. Keep the indentation exactly as shown.
67.	Save the file and open a terminal in the same folder.
68.	Apply the YAML file using kubectl apply -f pod.yaml.
69.	Check the Pod status using kubectl get pods.
70.	Wait until the Pod becomes Running. It may take a short time to download the image.
71.	Inspect the Pod using kubectl describe pod simple-pod and view logs if available.
72.	Delete the Pod using kubectl delete -f pod.yaml after the demonstration.
6. Commands / Configuration
# pod.yaml
apiVersion: v1
kind: Pod
metadata:
  name: simple-pod
  labels:
    app: demo
spec:
  containers:
    - name: nginx
      image: nginx:alpine
      ports:
        - containerPort: 80

# Run from the folder containing pod.yaml
kubectl get nodes
kubectl apply -f pod.yaml
kubectl get pods
kubectl describe pod simple-pod
kubectl logs simple-pod

# Cleanup
kubectl delete -f pod.yaml
7. Explanation of Important Commands
Command / term	Meaning
apiVersion: v1	Selects the core Kubernetes API version for a Pod.
kind: Pod	Specifies that the resource being created is a Pod.
metadata.name	Sets the Pod name to simple-pod.
metadata.labels	Adds labels that can be used to identify and select the Pod.
spec	Describes the desired Pod configuration.
containers	Lists the containers that should run inside the Pod.
image: nginx:alpine	Selects the container image.
containerPort: 80	Documents the port used by the container; it does not by itself expose the Pod outside the cluster.
kubectl apply -f	Creates or updates resources from a YAML file.
kubectl delete -f	Deletes the resource described by the YAML file.

8. Expected Result and Verification
•	kubectl get nodes lists the cluster nodes.
•	kubectl apply reports that the Pod was created or configured.
•	kubectl get pods eventually shows simple-pod with Running status and Ready 1/1.
•	kubectl describe pod shows the image, container and events.
•	After deletion, kubectl get pods no longer lists simple-pod.
9. Common Errors and Solutions
Problem	What to check / solution
YAML parsing error	Check indentation and use spaces rather than tabs.
kubectl cannot connect	Check that the cluster is running and the correct context is selected.
Pod remains ContainerCreating	Wait briefly and inspect kubectl describe pod simple-pod for events.
ImagePullBackOff	Check the image name and tag, network and registry access.
Pod name already exists	Inspect the existing Pod. If it belongs to your exercise, delete it before applying again; do not delete shared resources.
Pod is Pending	Use kubectl describe pod to read scheduling events and check available cluster resources.

10. Viva Questions with Answers
Q. What is a Pod? Ans. The smallest deployable unit in Kubernetes.
Q. What is YAML? Ans. A human-readable data serialization format often used for configuration files.
Q. What does apiVersion specify? Ans. The API version used for the Kubernetes resource.
Q. What does kind specify? Ans. The type of Kubernetes resource, such as Pod or Service.
Q. What is metadata? Ans. Information about the resource, such as its name and labels.
Q. What is spec? Ans. The desired configuration of the resource.
Q. What does kubectl apply -f do? Ans. Creates or updates resources from a manifest file.
Q. Does containerPort expose a Pod to the internet? Ans. No. It documents the container port; external access requires additional networking resources or port forwarding.
11. What to Show in the Practical Record
•	Screenshot of pod.yaml in VS Code.
•	Output of kubectl apply -f pod.yaml.
•	Output of kubectl get pods showing Running.
•	Output of describe/logs and deletion.
SET-S – Git Add, Commit, Log and Revert
Selected: SET-S Q2  |  Easier than building and tagging a Docker image with custom ports
1. Aim
Create a file, stage and commit it, view commit history and safely undo a commit using git revert.
2. Objectives
•	Create a file in a Git repository.
•	Understand the staging area.
•	Stage and commit a change.
•	View commit history.
•	Use git revert to create a new commit that reverses an earlier commit.
3. Theory
Git tracks changes in a repository. The working directory contains the files being edited. The staging area contains selected changes that will be included in the next commit. git add stages changes and git commit records them in the repository history. git log displays previous commits. git revert is used to undo the changes introduced by a particular commit by creating a new commit. It does not erase the earlier commit from history. This makes revert safer for shared history than rewriting commits. The practical first creates a repository and then demonstrates a simple revert.
4. Requirements / Prerequisites
•	Git installed and configured with user.name and user.email.
•	Git Bash or VS Code terminal.
•	A new folder for the practical.
5. Step-by-step Procedure
73.	Create a folder named GitOperations and move into it.
74.	Initialize a Git repository.
75.	Create a file named notes.txt and add a short line of text.
76.	Check git status. The new file should appear as untracked.
77.	Stage the file using git add notes.txt.
78.	Check git status again. The file should appear under changes to be committed.
79.	Create a commit using git commit -m.
80.	View the commit using git log --oneline.
81.	Make a second change to notes.txt, stage it and create a second commit.
82.	Run git log --oneline and copy the short ID of the latest commit.
83.	Run git revert using the latest commit ID. If an editor opens, save and close it to accept the default revert message.
84.	Run git log --oneline and inspect the file. The revert commit should be at the top and the previous content should be restored.
6. Commands / Configuration
mkdir GitOperations
cd GitOperations
git init

echo First version > notes.txt
git status
git add notes.txt
git status
git commit -m "Add first version"

git log --oneline

echo Second version >> notes.txt
git add notes.txt
git commit -m "Update notes"

git log --oneline

# Replace COMMIT_ID with the short ID of the latest update commit
git revert COMMIT_ID

git log --oneline
cat notes.txt
7. Explanation of Important Commands
Command / term	Meaning
git status	Shows untracked, modified and staged changes.
git add notes.txt	Stages the selected file for the next commit.
git commit -m	Creates a commit with the supplied message.
git log --oneline	Shows a compact commit history with short commit IDs.
git revert COMMIT_ID	Creates a new commit that reverses the changes introduced by the specified commit.
cat notes.txt	Displays the file contents in Git Bash.

8. Expected Result and Verification
•	The first commit appears in git log --oneline.
•	The second commit records the appended line.
•	After git revert, a new revert commit appears at the top of the log.
•	The file content returns to the state before the reverted update.
•	The earlier commits remain in the history.
9. Common Errors and Solutions
Problem	What to check / solution
Please tell me who you are error	Configure git config --global user.name and user.email.
Nothing to commit	Check that a file was changed and staged with git add.
Revert says local changes would be overwritten	Run git status and commit or safely save your unrelated changes before reverting.
Wrong commit ID	Copy the short ID from git log --oneline carefully.
Editor opens during revert	Save and close the editor to complete the revert message, or use git revert --no-edit COMMIT_ID.
File not found	Check the current directory and file name using pwd and ls.

10. Viva Questions with Answers
Q. What is the staging area? Ans. The intermediate area where selected changes are prepared before a commit.
Q. What does git add do? Ans. It stages file changes for the next commit.
Q. What does git commit do? Ans. It records staged changes in the repository history.
Q. What does git log show? Ans. The commit history.
Q. What is git revert? Ans. A command that creates a new commit to reverse an earlier commit.
Q. Does git revert delete the old commit? Ans. No. It preserves history and adds a new commit that undoes the change.
Q. Difference between git revert and git reset? Ans. Revert adds a new undo commit; reset moves the current branch pointer and can rewrite local history.
Q. What is a commit ID? Ans. A unique identifier for a commit, usually displayed as a hash.
11. What to Show in the Practical Record
•	Output of git status before and after staging.
•	Output of the two commits in git log --oneline.
•	Output of git revert.
•	Final file content and updated commit history.
SET-T – Create Git Branches, Merge and Resolve a Simple Conflict
Selected: SET-T Q1  |  Easier than implementing rollback/redeployment and interpreting pipeline logs
1. Aim
Create branches, make changes on separate branches, merge one branch and resolve a simple merge conflict.
2. Objectives
•	Understand why branches are used.
•	Create and switch branches.
•	Make separate commits on different branches.
•	Merge a branch into the main branch.
•	Resolve a simple merge conflict manually.
3. Theory
A branch is a separate line of development in Git. It allows work to be done without immediately changing the main branch. A merge combines the changes from one branch into another. If two branches modify the same part of a file differently, Git may report a merge conflict because it cannot decide which version to keep. The developer must edit the conflicted file, remove the conflict markers, keep the intended content, stage the resolved file and complete the merge commit. This exercise deliberately creates a small conflict in a text file.
4. Requirements / Prerequisites
•	Git installed and configured.
•	Git Bash or VS Code terminal.
•	A new folder for the exercise.
5. Step-by-step Procedure
85.	Create a folder named BranchPractical, move into it and initialize a repository.
86.	Create a file named story.txt with one line, stage it and commit it on the initial branch.
87.	Create and switch to a branch named feature using git switch -c feature.
88.	Change the line in story.txt to a feature version, stage and commit the change.
89.	Switch back to the main branch. If your initial branch is named master, use master instead of main in the next command.
90.	Change the same line in story.txt to a different main version, stage and commit it.
91.	Merge feature into main using git merge feature. Git should report a conflict because both branches changed the same line.
92.	Open story.txt in VS Code. Find the conflict markers <<<<<<<, ======= and >>>>>>>.
93.	Edit the file so that only the final intended line remains. Delete all conflict markers and save the file.
94.	Stage the resolved file and complete the merge commit.
95.	Run git status and git log --oneline --graph --all to verify the result.
6. Commands / Configuration
mkdir BranchPractical
cd BranchPractical
git init

echo Original line > story.txt
git add story.txt
git commit -m "Add story"

git switch -c feature
echo Feature version > story.txt
git add story.txt
git commit -m "Change story on feature"

# Use main or master, depending on the branch name shown by git branch
git switch main
echo Main version > story.txt
git add story.txt
git commit -m "Change story on main"

git merge feature

# After manually editing story.txt and removing conflict markers:
git add story.txt
git commit -m "Resolve merge conflict"

git status
git log --oneline --graph --all
7. Explanation of Important Commands
Command / term	Meaning
git branch	Lists local branches; the current branch is marked with an asterisk.
git switch -c feature	Creates a branch named feature and switches to it.
git switch main	Switches to the main branch. Use master if that is the actual branch name.
git merge feature	Merges the feature branch into the currently checked-out branch.
Conflict markers	Text inserted by Git to show competing changes: <<<<<<<, ======= and >>>>>>>.
git add story.txt	Stages the manually resolved file.
git commit	Completes the merge by recording the resolved result.
git log --oneline --graph --all	Displays a compact graphical view of commit history across branches.

8. Expected Result and Verification
•	git branch shows both branches.
•	The merge command reports a conflict in story.txt.
•	After editing, the file contains only the final chosen content and no conflict markers.
•	git status reports a clean working tree after the merge commit.
•	git log --oneline --graph --all shows the branch history and merge result.
9. Common Errors and Solutions
Problem	What to check / solution
Already on main/master name error	Run git branch and use the exact initial branch name.
Merge reports already up to date	Make sure both branches have separate commits before merging.
Conflict markers remain	Open the file and remove all marker lines, keeping only the intended final content.
Cannot commit because merge is incomplete	Resolve the file, run git add on it and then run git commit.
Uncommitted changes prevent switching	Check git status and commit or safely save the changes before switching branches.

10. Viva Questions with Answers
Q. What is a branch? Ans. A separate line of development in a Git repository.
Q. Why use branches? Ans. To work on features or fixes separately without immediately changing the main branch.
Q. What is merging? Ans. Combining changes from one branch into another.
Q. What is a merge conflict? Ans. A situation where Git cannot automatically combine competing changes.
Q. How do you resolve a conflict? Ans. Edit the conflicted file, remove conflict markers, keep the intended content, stage the file and complete the merge.
Q. What do the conflict markers mean? Ans. They mark the current branch's content, the separator and the incoming branch's content.
Q. What does git switch do? Ans. It changes the currently checked-out branch.
Q. How can you see all branches? Ans. Use git branch, or git branch -a to include remote-tracking branches.
11. What to Show in the Practical Record
•	Output of git branch showing both branches.
•	Screenshot of the conflict markers in VS Code.
•	Screenshot of the resolved file without markers.
•	Output of git status and git log --oneline --graph --all.
Final Quick Revision – Commands to Memorize
Topic	Most important commands / action
Git setup	git --version  |  git config --global user.name  |  git config --global user.email
Git repository	git init  |  git status
Git file operations	git add FILE  |  git commit -m "message"  |  git log --oneline  |  git revert ID
Git branches	git branch  |  git switch -c branch  |  git switch main  |  git merge branch
Docker lifecycle	docker pull IMAGE  |  docker create  |  docker start  |  docker ps -a  |  docker stop  |  docker rm  |  docker rmi
Dockerfile	docker build -t name:tag .  |  docker run -d --name name -p 8082:80 image
Jenkins Freestyle	New Item → Freestyle project → Git SCM → Build Step → Save → Build Now → Console Output
Jenkins automatic trigger	Job Configure → Build Triggers → Poll SCM → H/5 * * * *
Maven lifecycle	mvn clean  |  mvn validate  |  mvn compile  |  mvn test  |  mvn package  |  mvn install
Kubernetes inspect	kubectl get pods  |  kubectl describe pod NAME  |  kubectl logs NAME  |  kubectl get events
Kubernetes YAML	kubectl apply -f pod.yaml  |  kubectl get pods  |  kubectl delete -f pod.yaml

Exam-Day Reminders
•	Read the full question before starting. Confirm whether the examiner wants Git, Docker, Jenkins, Maven or Kubernetes.
•	Use the exact job name, repository URL, branch, Pod name and file name that you configured. Do not copy placeholders literally.
•	Show a verification command after the main operation: git status, docker ps, Jenkins Console Output, Maven BUILD SUCCESS or kubectl get pods.
•	If an error occurs, read the complete error message before changing commands. Most practical errors are caused by the wrong folder, a stopped service, a wrong name or a missing prerequisite.
•	Do not delete resources belonging to other students or shared lab exercises.
•	Set B and Set V are the same Docker lifecycle question. Set P and Set R both offer the same basic Pod YAML task; this handbook selected Maven for Set P and Pod YAML for Set R.
Official Documentation for Further Reference
•	Git: https://git-scm.com/docs
•	Docker: https://docs.docker.com/
•	Jenkins: https://www.jenkins.io/doc/
•	Apache Maven: https://maven.apache.org/guides/
•	Kubernetes: https://kubernetes.io/docs/
