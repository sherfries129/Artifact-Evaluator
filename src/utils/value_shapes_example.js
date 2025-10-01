// Phase 4: Value-Shapes and Operator Overloading Example
// This file demonstrates the syntax for value-shape operators.
// To compile: node freelang.js value-shapes-example.flx output.bin --experimental-value-shapes
//
// NOTE: This is a syntax demonstration only. Codegen is not yet implemented.
// The operators below will parse correctly but won't have the expected behavior
// until the enabling PR adds full implementation.

// Array concatenation with value-shape syntax
op A[] + B[] (
  // Future: This will call array_concat intrinsic
  // For now, it just defines the operator signature
  print 1;
)

// String concatenation with value-shape syntax
op A"" + B"" (
  // Future: This will call string_concat intrinsic
  // For now, it just defines the operator signature
  print 2;
)

// Object merging with value-shape syntax
op A{} + B{} (
  // Future: This will call object_merge intrinsic
  // For now, it just defines the operator signature
  print 3;
)

// Custom operators with value-shapes (not just +)
op A[] concat B[] (
  // This demonstrates that value-shapes work with any operator name
  print 4;
)

op A"" join B"" (
  // String concatenation with a different name
  print 5;
)

op A{} merge B{} (
  // Object merging with a different name
  print 6;
)

// Main program - just verify it compiles
print 42;
