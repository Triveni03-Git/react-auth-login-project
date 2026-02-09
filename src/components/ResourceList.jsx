import ResourceItem from "./ResourceItem";

const ResourceList = ({ resources, userRole }) => {
  return (
    <ul>
      {resources.map((resItem) => (
        <ResourceItem key={resItem.id} resource={resItem} userRole={userRole} />
      ))}
    </ul>
  );
};

export default ResourceList;
