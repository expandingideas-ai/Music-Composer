# Maestro Studio - AI Music Composer

Maestro Studio is a full-stack AI music composition tool. It has a FastAPI backend for generation, validation, storage, preview/export, and auth, plus a React/Vite frontend for workspaces, projects, editing, previewing, and exporting music.

## What This App Does

- Create user accounts, workspaces, and music projects.
- Generate chord progressions, melodies, lyrics, arrangement notes, and mixer settings.
- Edit project title, sections, chords, melody notes, lyrics, instrumentation, and settings.
- Save drafts, save as a new project, reopen old projects, and export music.
- Preview generated music in the browser.
- Export MIDI, WAV, MP3 when FFmpeg is available, stems, MusicXML, notation text, and ZIP packages.
- Store user, workspace, project, and draft data in SQLite or Neon/PostgreSQL.

## Project Structure

```text
Music_composer/
  backend/
    app.py              Backend start file. Run with: py app.py
    .env.example        Example environment file
    .env                Your real local environment file, not committed
    requirements.txt    Python dependencies
    app/
      main.py           FastAPI routes
      config.py         Environment settings
      storage.py        SQLite/PostgreSQL storage
      nim_client.py     NVIDIA NIM LLM client
      music.py          MIDI/WAV/export helpers
      schemas.py        API models

  frontend/
    package.json        Frontend scripts
    src/
      App.jsx           Main React app
      api.js            API calls
      styles.css        UI styling
```

## Requirements

- Windows PowerShell
- Python 3.11 or newer
- Node.js 18 or newer
- npm
- NVIDIA NIM API key
- Optional: Neon PostgreSQL database URL
- Optional: FFmpeg for MP3 export

## First-Time Setup

Run these commands from the project root:

```powershell
cd D:\Music_composer
py -m venv .venv
(Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned) ; (& d:\Music_composer\.venv\Scripts\Activate.ps1)
pip install -r backend\requirements.txt
```

Install the frontend dependencies:

```powershell
cd D:\Music_composer\frontend
npm install
```

## Create `.env` From `.env.example`

The backend reads environment values from `backend\.env`.

From the project root, copy the example file:

```powershell
cd D:\Music_composer
Copy-Item backend\.env.example backend\.env
```

Then open it:

```powershell
notepad backend\.env
```

Update these important values:

```text
NVIDIA_API_KEY=your_nvidia_api_key
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
```

If you do not want PostgreSQL/Neon yet, leave `DATABASE_URL=` empty and the app will use local SQLite from `APP_DATABASE_PATH`.

Do not share or commit your real `.env` file because it contains private keys and database passwords.

## Add NVIDIA NIM API Key

This project uses NVIDIA NIM for the LLM music composition agent.

1. Go to NVIDIA API Catalog:

```text
https://build.nvidia.com/
```

2. Sign in with your NVIDIA account.

3. Choose the model you want to use. The default project model is:

```text
meta/llama-3.1-8b-instruct
```

4. Create or copy your NVIDIA API key.

5. Open your backend environment file:

```powershell
notepad D:\Music_composer\backend\.env
```

6. Paste the key into this line:

```text
NVIDIA_API_KEY=your_real_nvidia_api_key_here
```

7. Keep these values as shown unless you want to change the model:

```text
ASSISTANT_PROVIDER=nvidia
NVIDIA_NIM_BASE_URL=https://integrate.api.nvidia.com
NVIDIA_NIM_MODEL=meta/llama-3.1-8b-instruct
```

After changing `.env`, restart the backend:

```powershell
cd D:\Music_composer\backend
py app.py
```

## Run The Program

Use two PowerShell terminals.

### Terminal 1 - Backend

```powershell
cd D:\Music_composer
(Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned) ; (& d:\Music_composer\.venv\Scripts\Activate.ps1)
cd backend
py app.py
```

Backend runs at:

```text
http://localhost:5050
```

### Terminal 2 - Frontend

```powershell
cd D:\Music_composer
(Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned) ; (& d:\Music_composer\.venv\Scripts\Activate.ps1)
cd frontend
npm start
```

Frontend runs at:

```text
http://localhost:5173
```

Open `http://localhost:5173` in your browser.

## PowerShell Note

If PowerShell blocks script activation, use this command before activating the virtual environment:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
```

This only changes the policy for the current PowerShell window.

## Environment Values

Common backend environment settings:

```text
APP_NAME=Jarvis Backend
NODE_ENV=development
HOST=0.0.0.0
PORT=5050
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:5173,http://localhost:4173,http://localhost
ASSISTANT_PROVIDER=nvidia
NVIDIA_API_KEY=your_nvidia_api_key
NVIDIA_NIM_BASE_URL=https://integrate.api.nvidia.com
NVIDIA_NIM_MODEL=meta/llama-3.1-8b-instruct
APP_DATABASE_PATH=./data/drafts.db
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
NVIDIA_NIM_TIMEOUT_SECONDS=180
NVIDIA_NIM_RETRIES=1
FLUIDSYNTH_PATH=./tools/fluidsynth/dist/fluidsynth-v2.5.4-win10-x64-cpp11/bin/fluidsynth.exe
SOUNDFONT_PATH=./assets/soundfonts/MuseScore_General.sf3
```

## Why This LLM Is Used

The project is configured to use:

```text
meta/llama-3.1-8b-instruct
```

through NVIDIA NIM:

```text
https://integrate.api.nvidia.com
```

This model/provider is used because:

- It follows structured instructions well for JSON music composition output.
- It is fast enough for an interactive music editor workflow.
- NVIDIA NIM provides an OpenAI-compatible API, so the backend integration is simple and stable.
- The app can keep music generation as text/structure while Python handles actual MIDI, WAV, and export rendering.
- The model is affordable and practical for development compared with very large models.

You can change the model later by editing this value in `backend\.env`:

```text
NVIDIA_NIM_MODEL=your_other_model_name
```

## Database

The app supports two storage modes:

- SQLite: easiest for local development. Leave `DATABASE_URL=` empty.
- Neon/PostgreSQL: better for online deployment and shared access. Put your Neon connection string in `DATABASE_URL`.

For separate frontend/backend deployment, keep the backend connected to Neon/PostgreSQL. The frontend talks to the backend API, and the backend reads/writes the shared database.

## Screenshots

Place screenshots in a folder like:

```text
docs/screenshots/
```

Example README image format:

```md
!<img width="1907" height="912" alt="dashboard" src="https://github.com/user-attachments/assets/daab07a1-aa98-4903-be4d-b39b7033da9f" />
<img width="1896" height="890" alt="dashboard one" src="https://github.com/user-attachments/assets/40e6a3e5-1dec-491c-acbb-44d92c19a60f" />
<img width="1891" height="906" alt="login" src="https://github.com/user-attachments/assets/08cd4490-c9ee-4732-a49f-9c92c03d54bc" />
<img width="1902" height="900" alt="databse" src="https://github.com/user-attachments/assets/50bfc27b-e565-4ec2-9532-2605e512bb2f" />
<img width="1896" height="890" alt="dashboard one" src="https://github.com/user-attachments/assets/7862f88c-0faa-4caf-83ff-0f148d27e171" />
<img width="1891" height="906" alt="login" src="https://github.com/user-attachments/assets/df24bbb9-9e29-429d-9583-2de5c0773868" />
<img width="1902" height="900" alt="databse" src="https://github.com/user-attachments/assets/abbdaf53-ecb9-4557-b21a-d97152f3b372" />
<img width="1907" height="912" alt="dashboard" src="https://github.com/user-attachments/assets/6a957ad7-6799-4443-9bc2-4dcd74aaa9c9" />
<img width="1891" height="906" alt="login" src="https://github.com/user-attachments/assets/4072891d-63ef-4136-9dd0-d2095002fbdc" />
<img width="1902" height="900" alt="databse" src="https://github.com/user-attachments/assets/47aab045-028c-4b5c-9815-20cdad8d7f66" />
<img width="1907" height="912" alt="dashboard" src="https://github.com/user-attachments/assets/b6112fca-3348-482b-a259-b6573044a998" />
<img width="1896" height="890" alt="dashboard one" src="https://github.com/user-attachments/assets/7636c14b-9450-45c9-a6ef-72c9774f23c4" />
<img width="1902" height="900" alt="databse" src="https://github.com/user-attachments/assets/9ef3107a-9092-45b7-93d9-7904eea7601f" />
<img width="1907" height="912" alt="dashboard" src="https://github.com/user-attachments/assets/be1fbee5-1f22-4740-b745-7f8335bcc53c" />
<img width="1896" height="890" alt="dashboard one" src="https://github.com/user-attachments/assets/e4ef3e63-08b3-4560-b98e-38f5be9bf82f" />
<img width="1891" height="906" alt="login" src="https://github.com/user-attachments/assets/875f0bc1-c463-4a94-9310-397d0870e85f" />
[Dashboard](docs/screenshots/dashboard.png)

![Studio](docs/screenshots/studio.png)

![Composer](docs/screenshots/composer.png)
```

Keep one blank line between screenshots so the README has clean spacing.

## Useful Commands

Build frontend:

```powershell
cd D:\Music_composer\frontend
npm run build
```

Run backend tests:

```powershell
cd D:\Music_composer
(Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned) ; (& d:\Music_composer\.venv\Scripts\Activate.ps1)
pytest backend\tests
```

## Troubleshooting

If backend does not start:

- Make sure the virtual environment is activated.
- Make sure `backend\.env` exists.
- Make sure Python dependencies are installed with `pip install -r backend\requirements.txt`.
- Make sure port `5050` is free.

If frontend does not start:

- Run `npm install` inside `frontend`.
- Make sure Node.js is installed.
- Make sure port `5173` is free.

If frontend cannot call backend:

- Start backend first with `py app.py`.
- Check `CORS_ORIGIN` includes `http://localhost:5173`.
- Check the frontend is using `http://localhost:5050/api/v1`.

## Disclaimer

AI-generated music can resemble existing music. Review and edit generated output before commercial use, and make sure you have the rights needed for release.
