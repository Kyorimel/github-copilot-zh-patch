' Silent launcher for the GitHub Copilot Chinese patch.
' wscript = no console window; node runs hidden; user sees only the app.
' NOTE: keep this file pure ASCII. wscript reads .vbs as ANSI, so any
' non-ASCII byte inside a comment or string breaks parsing.
Option Explicit

Dim fso, sh, root, nodeExe, launcher, cmd
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

root = fso.GetParentFolderName(WScript.ScriptFullName)
launcher = root & "\src\launcher.js"

nodeExe = sh.RegRead("HKCU\Software\CopilotZhPatch\NodeExe")

If Not fso.FileExists(nodeExe) Then
  nodeExe = "node.exe"
End If

cmd = """" & nodeExe & """ """ & launcher & """"

' 0 = hidden window, False = do not wait
sh.Run cmd, 0, False
