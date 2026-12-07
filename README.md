# Galactic Adventure

## Prerequisites

Ensure that the following tools are installed before setting up the application:

- Node.js 24 LTS with npm (tested with Node.js 24.14.0)
- Docker with Docker Compose

**Important:** Docker must be running before starting the application, as Mailpit runs in a Docker container. On Windows and macOS, this typically means starting Docker Desktop.

## First-Time Setup

From the project root, run:

``` bash
npm run setup
```

This command installs the project dependencies, initializes the SQLite database, and loads the sample data. Run this command only during the initial setup unless you intend to redeploy the database.

## Running the Application

``` bash
npm run dev
```

This command starts the Mailpit container and launches the SAP CAP application in watch mode.

| Component | URL |
|---|---|
| Fiori application | [Open Galactic Adventure](http://localhost:4004/galactic.adventure.spacefarers/index.html) |
| CAP service index | [Open the CAP service index](http://localhost:4004/) |
| OData service | [Open the OData service document](http://localhost:4004/galactic-adventure/) |
| OData metadata | [View the OData metadata](http://localhost:4004/galactic-adventure/$metadata) |
| Mailpit | [Open the Mailpit inbox](http://localhost:8025/) |

Mailpit captures welcome emails locally without delivering them to external recipients.

## Authentication and Demo Users

The application uses locally configured demo users for development and evaluation. Available usernames, passwords, assigned roles, and planet assignments are defined in the `.cdsrc.json` file under `requires.auth` in the development profile.

| Role | Access |
|---|---|
| `GalacticUser` | Can access and manage spacefarers from the user's assigned planet only. Cannot change an existing spacefarer's origin planet. |
| `GalacticAdmin` | Can access and manage spacefarers across all planets, including changing their origin planet. |

Use the configured accounts to evaluate role-based and planet-based access restrictions. To switch between users, open a separate private browsing session or restart the browser session.

The demo authentication configuration is intended for local development and evaluation only, not for production use.

## Stopping the Application

Stop the CAP server by pressing `Ctrl+C`, then stop the Mailpit container:

``` bash
npm run mail:stop
```

## Windows PowerShell

If the PowerShell execution policy blocks npm scripts, use `npm.cmd` instead of `npm`, or execute the commands in Command Prompt (CMD).
