import * as assert from 'assert';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
// import * as myExtension from '../../extension';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

    test('Open "demo.adoc"', async () => {
		var document = await vscode.workspace.openTextDocument(__dirname + '/../../demo.adoc');
		assert.ok(document);
		var editor = await vscode.window.showTextDocument(document);
		assert.ok(editor);
    });
});
