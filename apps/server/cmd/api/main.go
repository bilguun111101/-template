package main

/**
Step 1:
	func foo() *int {
		x := 10
		return &x
	}
Step 2:
	func foo() func() int {
		x := 10
		return func() int {
			return x
		}
	}
Step 3:
	func foo() interface{} {
		x := 10
		return x
	}
*/

func main() {
	// os.Exit(commands.Execute())	
}