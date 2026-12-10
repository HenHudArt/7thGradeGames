const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.Mouse,
		C3.Plugins.Camera3D,
		C3.Plugins.Button,
		C3.Plugins.Mouse.Cnds.OnObjectClicked,
		C3.Plugins.System.Acts.GoToLayout,
		C3.Plugins.Button.Cnds.OnClicked
	];
};
self.C3_JsPropNameTable = [
	{Sprite: 0},
	{Sprite2: 0},
	{background: 0},
	{Sprite6: 0},
	{Sprite7: 0},
	{Mouse: 0},
	{Sprite9: 0},
	{Sprite10: 0},
	{Sprite12: 0},
	{People: 0},
	{Sprite19: 0},
	{Sprite21: 0},
	{"3DCamera": 0},
	{TryAgain: 0},
	{girl: 0},
	{YaY: 0},
	{Person: 0},
	{Lucy: 0},
	{Sprite4: 0},
	{Sprite5: 0},
	{Sprite8: 0},
	{Sprite11: 0},
	{movetonextlevel: 0},
	{Intro2: 0},
	{Button: 0}
];

self.InstanceType = {
	Sprite: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	background: class extends self.ISpriteInstance {},
	Sprite6: class extends self.ISpriteInstance {},
	Sprite7: class extends self.ISpriteInstance {},
	Mouse: class extends self.IInstance {},
	Sprite9: class extends self.ISpriteInstance {},
	Sprite10: class extends self.ISpriteInstance {},
	Sprite12: class extends self.ISpriteInstance {},
	People: class extends self.ISpriteInstance {},
	Sprite19: class extends self.ISpriteInstance {},
	Sprite21: class extends self.ISpriteInstance {},
	_3DCamera: class extends self.IInstance {},
	TryAgain: class extends self.IButtonInstance {},
	girl: class extends self.ISpriteInstance {},
	YaY: class extends self.ISpriteInstance {},
	Person: class extends self.ISpriteInstance {},
	Lucy: class extends self.ISpriteInstance {},
	Sprite4: class extends self.ISpriteInstance {},
	Sprite5: class extends self.ISpriteInstance {},
	Sprite8: class extends self.ISpriteInstance {},
	Sprite11: class extends self.ISpriteInstance {},
	movetonextlevel: class extends self.IButtonInstance {},
	Intro2: class extends self.IButtonInstance {},
	Button: class extends self.IButtonInstance {}
}