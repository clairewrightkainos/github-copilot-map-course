# Exercise 8 Reflection

The multi-agent pipeline separates the work into focused roles: the code reviewer identifies and ranks security findings, then the test writer uses those findings to create tests for the intended safe behavior. Passing the review findings between agents makes the handoff explicit and helps keep the tests aligned with the issues found.

A single prompt could ask for both tasks, but the staged delegation makes the sequence and each agent’s contribution easier to inspect. 
