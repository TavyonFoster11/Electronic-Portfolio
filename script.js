const resumeUpload = document.getElementById('resume-upload');
const fileInfo = document.getElementById('file-info');
const githubLink = document.getElementById('github-link');

resumeUpload?.addEventListener('change', (event) => {
  const target = event.target;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    fileInfo.textContent = `Selected file: ${file.name}`;
  } else {
    fileInfo.textContent = 'No file selected yet.';
  }
});

// Replace the placeholders with your actual GitHub username automatically if needed.
const githubUsername = 'TavyonFoster11';
if (githubLink) {
  githubLink.href = `https://github.com/${githubUsername}`;
}
