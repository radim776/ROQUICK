function initRQ()
{
	var RQ={
		_:{
			Perms:{
				"play-audio":{
					Name:"Audio playing",
					Description:"Allows playing sound",
					Id:"play-audio",
					Granted:false
				}
			}
		},
		Vars:{},
		IFrameMode:false,
		Log:function(...args){console.log(args);},
		Variable:function(VarName,Value)
		{
			if (!VarName)
			{
				RQ.E("cannot save a variable without a name");
			}
			if (Value==undefined)
			{
				RQ.W("warning: variable value is undefined");
			}
			RQ.Vars[VarName]=Value;
		},
		json_decode:function(data,SaveTo="result")
		{
			let cleanedString = data.replace(/\\n/g, ' ');
			RQ.Variable(SaveTo,JSON.parse(cleanedString));
		},
		json_encode:function(data,SaveTo="result")
		{
			let cleanedString = data.replace(/\\n/g, ' ');
			RQ.Variable(SaveTo,JSON.stringify(cleanedString));
		},
		
		Version:"1.0.1",
		Name:"RoQuick",
		Build:"<?php echo date('Y-m-d H:i:s', strtotime('+1 hour', filectime(__FILE__))); ?>",
		Author:"ROINC SOFTWARE",
	
		ClearVariables:function(){
			for (let key in RQ.Vars) {
				if (RQ.Vars.hasOwnProperty(key)) {
					delete RQ.Vars[key];
				}
			}
		},
		add: function (a, b, saveToVar) {
			let result = a + b;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		subtract: function (a, b, saveToVar) {
			let result = a - b;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		multiply: function (a, b, saveToVar) {
			let result = a * b;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		divide: function (a, b, saveToVar) {
			if (b === 0) {
				console.error("Division by zero");
				return NaN;
			}
			let result = a / b;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		push: function (arr, item, saveToVar) {
			arr.push(item);
			return saveToVar ? (RQ.Vars[saveToVar] = arr) : arr;
		},
		pop: function (arr, saveToVar) {
			let result = arr.pop();
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		shift: function (arr, saveToVar) {
			let result = arr.shift();
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		unshift: function (arr, item, saveToVar) {
			arr.unshift(item);
			return saveToVar ? (RQ.Vars[saveToVar] = arr) : arr;
		},
		toUpperCase: function (str, saveToVar) {
			let result = str.toUpperCase();
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		toLowerCase: function (str, saveToVar) {
			let result = str.toLowerCase();
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		trim: function (str, saveToVar) {
			let result = str.trim();
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		concat: function (...args) {
			let saveToVar = typeof args[args.length - 1] === "string" && args.length > 1 ? args.pop() : null;
			let result = args.join('');
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		randomInt: function (min, max, saveToVar) {
			let result = Math.floor(Math.random() * (max - min + 1)) + min;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		randomFloat: function (min, max, saveToVar) {
			let result = Math.random() * (max - min) + min;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		getCurrentDate: function (saveToVar) {
			let result = new Date().toLocaleDateString('en-GB', {
				day: '2-digit',
				month: '2-digit',
				year: 'numeric'
			});
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		getCurrentTime: function (saveToVar) {
			let result = new Date().toLocaleTimeString();
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		objectKeys: function (obj, saveToVar) {
			let result = Object.keys(obj);
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		joinstr:function(...args)
		{
			return args.join("");
		},
		objectValues: function (obj, saveToVar) {
			let result = Object.values(obj);
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		generateUUID: function (saveToVar) {
			let result = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
				let r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
				return v.toString(16);
			});
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		min: function (arr, saveToVar) {
			let result = Math.min(...arr);
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		max: function (arr, saveToVar) {
			let result = Math.max(...arr);
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		average: function (arr, saveToVar) {
			let result = arr.reduce((sum, value) => sum + value, 0) / arr.length;
			return saveToVar ? (RQ.Vars[saveToVar] = result) : result;
		},
		ceil:function(n=0,s="result")
		{RQ.Variable(s,Math.ceil(n))},
		floor:function(n=0,s="result")
		{RQ.Variable(s,Math.floor(n))},
		pow:function(n=0,b=0,s="result")
		{RQ.Variable(s,Math.pow(n,b))},
		abs:function(n=0,s="result")
		{RQ.Variable(s,Math.floor(n))},
		sqrt:function(n=0,s="result")
		{RQ.Variable(s,Math.ceil(n))},
		E:function (d){console.error(d);},
		W:function (d){console.warn(d);},
		_fetcherror:function(err)
		{
			RQ.E(err.toString());
		},
		fetchUrl:function(SaveToVar="FetchResult",CallFunc,URL,RqType="GET",RqBody="")
		{
			if(!(URL.startsWith("http://")||URL.startsWith("https://")))
			{
				RQ.E("a url must start with 'http(s)://'");
				RQ._fetcherror("a url must start with 'http(s)://'");
				return;
			}

			fetch(URL,{
				method:RqType,
				body:RqBody !== "" ? JSON.stringify(RqBody) : undefined
			})
			.then(response => {
				if (!response.ok) {
					throw new Error("HTTP Error: " + response.status);
				}
				return response.text();
			})
			.then(data => {
				RQ.Variable(SaveToVar,data);
				//RQ[SaveToVar] = data;
				if(CallFunc!=undefined){CallFunc(data);}
			})
			.catch(error => RQ._fetcherror(error));
		},
		FetchErrHandler:function(Functionhandler)
		{
			if(typeof(Functionhandler)=="function")
			{
				RQ._fetcherror=Functionhandler
			}
			else
			{
				RQ.E("Invalid function parameter 1");
			}
		},
		_prepareforrunning:function(){console.warn("_prepareforrunning is DEPRECATED");},
		_get:function(get)
		{
			if(get&&get=="_")
			{
				RQ.W("CANNOT INDEX '_'");
				return undefined;
			}
			if(RQ.Vars[get])
			{
				return RQ.Vars[get];
			}
			else if(RQ[get])
			{
				return RQ[get];
			}
			else
			{
				return get;
			}
		},
		MakeWindow:function(SaveTo="win",Name="RQ window",Height=600,Width=480)
		{
			if(RQ._get("IFrameMode")==true)
			{
				RQ.W("using IFRAME mode fallback");
				let iframeContainer = document.getElementById('IframeContainer');
		
				if (iframeContainer)
				{
					let iframe = document.createElement('iframe');
				
					iframe.width = Width;
					iframe.height = Height;
					iframe.src = "about:blank";
					iframe.sandbox = "allow-scripts allow-same-origin allow-modals allow-forms allow-popups";
					iframe.style.border = "none";
					iframe.style.backgroundColor="white";
				
					iframe.title = Name;

					iframeContainer.appendChild(iframe);

					iframe.contentWindow.document.open();
					iframe.contentWindow.document.close();

					iframe.contentWindow.close=function()
					{
						iframe.remove();
					};
				
					RQ.Variable(SaveTo, iframe.contentWindow);
				}
				else
				{
					RQ.E("failed to create window: no 'IframeContainer' s found");
				}
			}
			else
			{
				let win=window.open("about:blank", "_blank", `width=${Height},height=${Width}`);
				if(!win)
				{
					RQ.E("failed to create window.  was it blocked?");
					return null;
				}
				win.document.open().close();
				win.document.title=Name;
				RQ.Variable(SaveTo,win);
			}
			
		},
		WindowWrite:function(Window=RQ._get("win"),Data="")
		{
			if(Window&&Window.document){
				Window.document.write(Data);
			}else{RQ.W("please pass a valid WINDOW variable.");}
		},
		WindowClose:function(Window=RQ._get("win"))
		{
			if(Window){
				Window.close();
			}else{RQ.W("please pass a valid WINDOW variable.");}
		},
		WindowGet:function(Window=RQ._get("win"),Query,SaveTo="elem")
		{
			const element = Window.document.querySelector(Query);
			if(!element)
				{
					RQ.E("Cannot find "+element);
					return null;
				}
			if(SaveTo){RQ.Variable(SaveTo, element);}
			return element;
		},
		WindowOnClicked:function(Window=RQ._get("win"),element,OnClicked)
		{
			const targetElement = Window.document.querySelector(element);
			if(!targetElement)
			{
				RQ.E("Cannot find "+element);
				return null;
			}
			targetElement.addEventListener('click', function() {
				OnClicked(targetElement);
			});
		},
		WindowOnHover:function(Window=RQ._get("win"),element,OnClicked)
		{
			const targetElement = Window.document.querySelector(element);
			if(!targetElement)
				{
					RQ.E("Cannot find "+element);
					return null;
				}
			targetElement.addEventListener('mouseover', function() {
				OnClicked(targetElement);
			});
		},
		WindowWriteHTMLElement:function(Window=RQ._get("win"),element,Content,OptionalOptions="")
		{
			Window.document.write(`<${element} ${OptionalOptions}>${Content}</${element}>`);
		},
		ElementGet:function(SaveTo="elem",Window=RQ._get("win"),Query)
		{
			const targetElement = Window.document.querySelector(Query);
			if(SaveTo){RQ.Variable(SaveTo,targetElement);}
			return targetElement;
		},
		ElementOverWriteHTML:function(Elem=RQ._get("elem"),NewContent)
		{
			Elem.innerHTML=NewContent;
		},
		ElementGetHTML:function(Elem=RQ._get("elem"),SaveTo="result")
		{
			if(SaveTo){RQ.Variable(SaveTo,Elem.innerHTML);}
			return Elem.innerHTML;
		},
		ElementGetAttributes:function(Elem=RQ._get("elem"),SaveTo="result")
		{
			if(SaveTo){RQ.Variable(SaveTo,Elem.attributes);}
			return Elem.attributes;
		},
		ElementDelete:function(Elem=RQ._get("elem"))
		{
			Elem.remove();
		},
		ElementScrollIntoView:function(Elem=RQ._get("elem"))
		{
			if (/MSIE|Trident/.test(navigator.userAgent)) {
				Elem.scrollIntoView(true);
				return;
			}
			Elem.scrollIntoView({ behavior: "smooth", block: "center" });
		},
		WindowAlert:function(Window=RQ._get("win"),Msg)
		{
			Window.alert(Msg);
			//let w2=window.open("about:blank", "_blank", `width=400,height=200`);
			//w2.document.write(`<h3>${RQ.HTMLSafe(Msg)}</h3><br><button onclick='self.close()'>Close</button>`);
		},
		WindowPrompt:function(Window=RQ._get("win"),Msg="Please input some text",AfterResult) {
			if(typeof AfterResult=="function")
			{
				let res=Window.prompt(Msg);
				AfterResult(res);
			}
			else
			{
				RQ.W("warning: the AFTERRESULT variable is not a function, it was "+typeof AfterResult);
			}
		},
		HTMLSafe:function(str="",SaveTo="HTMLSafeResult") {
			if (typeof str !== 'string') return str;

			let result="";
		
			const element = document.createElement('div');
			if (str) {
				element.textContent = str;
				result=element.innerHTML;
				element.remove();
			}
			if(SaveTo){RQ.Variable(SaveTo,result);}
			return result;
		},
		Delay:function(Func,Time=500)
		{
			if(typeof Func=="function")
			{
				setTimeout(Func,Time);
			}
			else
			{
				RQ.W("warning: the FUNCTION variable is not a function, it was "+typeof Func);
			}
		},
		IsPhone:function(SaveTo="mobile")
		{
			const userAgent = navigator.userAgent || navigator.vendor || window.opera;

			if (/android/i.test(userAgent)) {
				RQ.Variable(SaveTo,true);
				return true;
			}

			if (/iPhone|iPad|iPod/i.test(userAgent)) {
				RQ.Variable(SaveTo,true);
				return true;
			}

			if (/windows phone/i.test(userAgent)) {
				RQ.Variable(SaveTo,true);
				return true;
			}

			RQ.Variable(SaveTo,false);
			return false;
		},
		IsFunction:function(F=RQ._get("func"),SaveTo)
		{
			if (typeof F=="function")
			{
				if(SaveTo){RQ.Variable(SaveTo,true);}
				return true;
			}
			else
			{
				if(SaveTo){RQ.Variable(SaveTo,false);}
				return false;
			}
		},
		EscapeString:function (str) {
			return str.replace(/[\\"'/]/g, match => `\\${match}`);
		},
		IsError:function(arg="null")
		{
			return (
				arg instanceof Error ||
				arg instanceof TypeError ||
				arg instanceof SyntaxError ||
				arg instanceof ReferenceError ||
				arg instanceof RangeError ||
				arg instanceof EvalError ||
				arg instanceof URIError ||
				arg instanceof AggregateError
			);
		},
		AskPermission:function(Permission="")
		{
			const PermissionV=RQ["_"]["Perms"][Permission];

			if(PermissionV)
			{
				if(PermissionV["Granted"])
				{
					return true;
				}

				const Granted=confirm(`The script is asking for the following permission: ${PermissionV["Name"]}\n\nDescription: ${PermissionV["Description"]}\n\nAllow it?`);

				if(Granted)
				{
					PermissionV["Granted"]=true;
					return true;
				}
				else
				{
					PermissionV["Granted"]=false;
					return false;
				}
			}
			else
			{
				RQ.W("the permission "+Permission+" does not exist");
				return false;
			}
		},
		HasPermission:function(Permission="")
		{
			const PermissionV=RQ["_"]["Perms"][Permission];

			if(PermissionV)
			{
				if(PermissionV["Granted"])
				{
					return true;
				}
				else
				{
					return false;
				}
			}
			else
			{
				RQ.W("the permission "+Permission+" does not exist");
				return false;
			}
		},
		PlaySound:function(SoundURL,Volume=100)
		{
			if(RQ.HasPermission("play-audio"))
			{
				let sound = new Audio(SoundURL);
				sound.play();
				sound.volume=Volume/100;
				return sound;
			}
			else
			{
				RQ.W("permission denied,  please use 'AskPermission \"play-audio\"' before playing sound.");
			}
		},
		StopSound:function(Sound=null)
		{
			if(Sound)
			{
				Sound.pause();
				Sound.currentTime = 0;
				return true;
			}
			else
			{
				RQ.W("failed to stop sound because the Sound variable is not valid");
				return false;
			}
		}
	};

RQ.IFrameMode=false;
	
	window.RQ=RQ;
	
	window.Vars=RQ.Vars;

	RQ.CompVar=function(arg,line)
	{
		if (!isNaN(arg) && arg !== '') {
			return parseFloat(arg);  // convert numbers to floats
		}else if (arg.trim()=="undefined" || arg.trim()=="true" || arg.trim()=="false" || arg.trim()=="null"){
			return `${arg}`;
		}else if (arg.startsWith("\"") && arg.endsWith("\"")){
			return `"${RQ.EscapeString(arg.slice(1,-1))}"`;
		} else if((arg.includes("[")||arg.includes("]"))){
			return arg.replace(/([a-zA-Z_$][\w$]*)\[(.*?)\]/g, (match, varName, index) => {
				let firstPart = varName;
				let secondPart = index;
				if(firstPart=="_")
				{
					RQ.W("CANNOT INDEX '_'");
					return "";
				}
				let FINAL=`RQ._get("${RQ.EscapeString(firstPart)}")[${RQ.EscapeString(secondPart)}]`;
				if(RQ.IsFunction(RQ._get(varName),null))
				{
					let processedArgs = index.split(/,(?![^\[]*\])/).map(arg => {
						arg = arg.trim();
						return RQ.CompVar(arg,line);
					});
					FINAL=`RQ._get("${RQ.EscapeString(firstPart)}")(${processedArgs.join(', ')})`;
				}
				return  FINAL;
			});
		}else if(arg.startsWith("$")){
			return `args[${RQ.EscapeString(arg.slice(1))}]`;
		}else if(arg==";" && line.trim().endsWith(";")){
			return "";
		} else if(!arg.includes(".")&&!arg.includes("\"")) {
			if(arg=="_")
				{
					RQ.W("CANNOT INDEX '_'");
					return "";
				}
			return `RQ._get("${RQ.EscapeString(arg)}")`;  // otherwise , treat it as a RQ VAR
		} else if(arg.includes(".")){
			if(arg=="_")
				{
					RQ.W("CANNOT INDEX '_'");
					return "";
				}
			return "RQ[\"" + RQ.EscapeString(arg) + "\"]";
		}else{
			return arg;
		}
	}

	function removeComments(str) {
		let withoutBlockComments = str.replace(/\/\*[\s\S]*?\*\//g, function(match, offset, string) {
			return match.includes('/*') && !string.slice(0, offset).includes('"') && !string.slice(0, offset).includes('\'') ? '' : match;
		});
		
		let withoutSingleLineComments = withoutBlockComments.replace(/\/\/[^\n]*/g, function(match, offset, string) {
			return match.includes('//') && !string.slice(0, offset).includes('"') && !string.slice(0, offset).includes('\'') ? '' : match;
		});
	
		return withoutSingleLineComments;
	}
	

	RQ.CompileRQ=function(rqCode) {
		let jsCode = "";
	
		let lines = rqCode.split("\n");
	
		lines.forEach(line => {
			line = removeComments(line.trim());
	
			//print
			if (line.startsWith("print ")) {
				let message = line.match(/print\s+"(.+?)"/);
				if (message) {
					jsCode += `console.log("${message[1]}");\n`;
				}
			}
	
			else if (line.startsWith("var ")) {
				let parts = line.slice(3).split(":").map(item => item.trim());
				let varName = parts[0].trim();
				let value = parts[1].trim();
				
				jsCode += `RQ.Variable(RQ._get("${varName}"), ${RQ.CompVar(value)});\n`;
			}
			
	
			else if (line.startsWith("func ")) {
				let funcMatch = line.match(/func\s+(\w+)\s*->\s*\{/);
				if (funcMatch) {
					let funcName = funcMatch[1];
					jsCode += `RQ.${funcName} = function(...args)\n{\n`;
				}
			}
	
			// closing brackets
			else if (line === "}") {
				jsCode += "}\n";
			}
	
			else if (line.startsWith("print ")) {
				let printMatch = line.match(/print\s+(.+)/);
				if (printMatch) {
					jsCode += `console.log(${printMatch[1]});\n`;
				}
			}
			else if (line.startsWith("if [")) {
				let condition = line.match(/if\s*\[(.*?)\]/);
				if (condition) {
					let conditionStr = condition[1].trim();

					let conditionParts = conditionStr.split(" ").map(item => item.trim());
					
					if (conditionParts.length === 3) {
						let var1 = conditionParts[0];
						let condition = conditionParts[1];
						let var2 = conditionParts[2];

						jsCode += `if (${RQ.CompVar(var1,line)} ${condition} ${RQ.CompVar(var2,line)})\n{\n`;
					} else {
						jsCode += `// invalid condition ${conditionStr}\n`;
					}

					blockLevel = 1;
				}
			} 

			else if (line.startsWith("return ")||line.startsWith("return")) {
				jsCode += "return;\n";
			}

			else if (line.startsWith("}else")||line.startsWith("} else")) {
				jsCode += "}\nelse\n{\n";
				blockLevel = 1;
			}
	
			else {
				let match = line.match(/^(\w+)\s+(.*)/);
				
				if (match) {
					let funcName = match[1];
					let args = match[2].trim();
					
					let processedArgs = args.split(/,(?![^\[]*\])/).map(arg => {
						arg = arg.trim();
						return RQ.CompVar(arg,line);
					});
	
					jsCode += `RQ.${funcName}(${processedArgs.join(', ')});\n`;
				}
			}
		});
	
		return jsCode;
	}
	
	RQ.run=function(RqCode,PrintCompiledJSCode=false)
	{
		let Text = RqCode.trim();
	
		const RQCompiled=RQ.CompileRQ(Text);
		if(PrintCompiledJSCode)
		{
			console.log(RQCompiled);
		}
		
	/*
		function captureConsoleLog(callback) {
			let logOutput = [];
			let originalLog = console.log;
			let originalError = console.error;
	
			console.log = function (...args) {
				logOutput.push(args.join(" "));
				originalLog.apply(console, args);
			};
	
			console.error = function (...args) {
				logOutput.push(args.join(" "));
				originalError.apply(console, args);
			};
	
			callback();
	
			console.log = originalLog;
			console.error = originalError;
			return logOutput;
		}
		let output
		*/
		function sandboxrun(code) {
			const sandbox = {
				allowedWindow: {
					open: window.open,
					console: window.console,
				},
			};
		
			const func = new Function('sandbox', `
				with (sandbox) {
					${code}
				}
			`);
		
			try {
				func(sandbox);
			} catch (err) {
				console.error(err);
			}
		}
		
		try {
			RQ._reloadrq();
			const output = sandboxrun(RQCompiled);
		} catch (e) {
			return { success: false, output: e.toString(), outputarr: [e.toString()] };
		}
		
		
	
		return {success:true};
	
		/*
		const TextArr = Text.split(/\s+/);
		console.log(TextArr);
		
		TextArr.forEach(element => {
			console.log(element);
		});
		*/
	}

	RQ._reloadrq=initRQ;
}

initRQ();
	
RQ.Log("RQ is initialized !");

RQ._reloadrq=initRQ;
