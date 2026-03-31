
const withLogger = (WrappedComponent) => {
  return (props) => {
    console.log(`HOC Log : ${WrappedComponent.name} Rendered`);
    return (
    <WrappedComponent {...props} />
    )
  };
}
const MyComponent = (props) => {
  return (
  <div>Hello, {props.name}! This is the wrapped component content.</div>
  )
};

const EnhancedComponent = withLogger(MyComponent);

const Application = () => {
  return (
    <>
      <h1>HOC Example with Logging</h1>
      <EnhancedComponent name="Kiran" />
    </>
  );
};

export default Application;