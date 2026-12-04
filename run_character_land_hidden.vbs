' Character Land server - run without a console window
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
folder = fso.GetParentFolderName(WScript.ScriptFullName)
bat = folder & "\run_character_land_hidden.bat"
If fso.FileExists(bat) Then
    sh.CurrentDirectory = folder
    sh.Run "cmd /c """"" & bat & """""", 0, False
Else
    MsgBox "File not found: " & bat, 48, "Character Land"
End If
