import { useState } from "react";
import Button from "../../ui/Button/Button";
import Input from "../../ui/Input/Input";

function CustomerForm() {
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      alert("Saved successfully!");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <div>
        <Button
          variant="filled"
          color="primary"
          loading={loading}
          loadingText="Saving..."
          onClick={handleSave}
        >
          Save Changes
        </Button>
        {/* Filled */}
        <Button variant="filled">Submit</Button>

        {/* Outlined */}
        <Button variant="outlined">Cancel</Button>

        {/* Text */}
        <Button variant="text" fullWidth={false}>
          Learn More
        </Button>

        {/* Different colors */}
        <Button color="danger">Delete</Button>

        <Button color="success">Approve</Button>

        {/* Sizes */}
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>

        {/* Shapes */}
        <Button shape="rounded">Rounded</Button>
        <Button shape="rectangle">Rectangle</Button>
        <Button shape="pill">Pill</Button>

        {/* Disabled */}
        <Button disabled>Disabled</Button>

        {/* Loading */}
        <Button loading loadingText="Please wait...">
          Submit
        </Button>

        {/* Focused */}
        <Button state="focused">Focused</Button>

        {/* Success */}
        <Button state="success">Completed</Button>

        {/* Submit */}
        <Button type="submit">Save Changes</Button>

        <Button variant="filled" startIcon={<span>+</span>}>
          Add Customer
        </Button>

        <Button variant="outlined" endIcon={<span>→</span>}>
          Continue
        </Button>

        <Button variant="filled" color="danger" startIcon={<span>×</span>}>
          Delete
        </Button>
      </div>

      {/* Default */}
      <Input
        label="Customer name"
        type="text"
        placeholder="Enter customer name"
        required
      />

      {/* Email */}
      <Input label="Email address" type="email" placeholder="Enter email" />

      {/* Number */}
      <Input
        label="Mobile number"
        type="number"
        placeholder="Enter mobile number"
      />

      {/* Password */}
      <Input label="Password" type="password" placeholder="Enter password" />

      {/* Error */}
      <Input
        label="Username"
        error="Username is already taken"
        placeholder="Enter username"
      />

      {/* Disabled */}
      <Input label="Customer ID" value="CUS001" disabled />

      {/* Readonly */}
      <Input label="Account number" value="123456789" readOnly />

      {/* Success */}
      <Input label="Email" value="jerry@gmail.com" success />

      {/* Helper text */}
      <Input
        label="Password"
        type="password"
        helperText="Password must contain at least 8 characters."
      />

      {/* Focused */}
      <Input label="Customer name" focused placeholder="Focused input" />
    </div>
  );
}

export default CustomerForm;
