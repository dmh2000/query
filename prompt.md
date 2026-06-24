# examples of accessing hosted large language models directly

- if you have any questions or see any problems with this prompt, stop and ask me
- in all examples, take a string argument in quotes for the query input
- use auth tokens from the current environment. 
- each example should be a minimal python program that communicates with the specified provider and model and outputs the results.
- use uv venv to install any required python modules. if you are not sure which one to use, stop and ask me
- write all specified python files in directory ./query
- use these models
  - OpenAI: "gpt-4o-mini"
  - Claude: "claude-haiku-4-5"
  - Gemini: "gemini-2.0-flash-lite"
- use subagents to yield each example if possible  
- 

## OpenAI REST query
create a simple examaple of executing a REST query to the OpenAI REST API and endpoint
name it openai_rest.py

## OpenAI SDK query
create a simple example of executing an SDK query to the OpenAI SDK module
name it openai_sdk.py

## Claude REST query 
create a simple example of executing a REST query to the Anthropic endpoint using the OpenAI REST API 
name it claude_rest.py

## Claude SDK query
create a simple example of executing an SDK query to the Anthropic Claude SDK module
name it claude_sdk.py

## Gemini REST query 
create a simple example of executing a REST query to the Google gemini endpoint using the OpenAI REST API 
name it gemini_rest.py

## Gemini SDK query
create a simple example of executing an SDK query to the Google Gemini SDK module
name it gemini_sdk.py

## Langchain SDK query
create a simple example of executing a LangChain SDK query
the example should perform the query three times, once using OpenAI, once using Claude and once using Gemini
and print the output of each
name it langchain_sdk.py



---

@query/query/claude_sdk.py @query/gemini_sdk.py @query/openai_sdk.py langchain_sdk.py For each of these quiries, create a version that uses typescript instead of python. give each new file with the same name with the typescript suffix

---

@query @query/query.md I am composing a blog post that illustrates the various methods to do a simple query to some LLM's. I want to populate the sections in query.md with the associated code snippets. There is an example for the Claude REST request. Add the remaining code snippets in the appropriate sections