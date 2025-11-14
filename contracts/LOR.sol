// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract LOR {
    struct Student {
        string name;
        string email;
        string course;
        bool requested; 
        bool approved;
    }

    mapping(uint256 => Student) public students;
    uint256 public studentCount;

    address public owner;
    mapping(address => bool) public approvers;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not contract owner");
        _;
    }

    modifier onlyApprover() {
        require(approvers[msg.sender], "Not an authorized approver");
        _;
    }

    // Owner can authorize approvers
    function authorizeApprover(address _approver) public onlyOwner {
        approvers[_approver] = true;
    }

    // Owner can deauthorize approvers
    function deauthorizeApprover(address _approver) public onlyOwner {
        approvers[_approver] = false;
    }

    // Add student details
    function addStudent(string memory _name, string memory _email, string memory _course) public returns(uint256) {
        uint256 studentId = studentCount++;
        students[studentId] = Student({
            name: _name,
            email: _email,
            course: _course,
            requested: false,
            approved: false
        });
        return studentId;
    }

    // Request recommendation
    function requestRecommendation(uint256 _studentId) public {
        require(!students[_studentId].requested, "Recommendation already requested");
        students[_studentId].requested = true;
    }

    // Approve recommendation (only authorized approvers)
    function approveRecommendation(uint256 _studentId) public onlyApprover {
        require(students[_studentId].requested, "No recommendation requested");
        require(!students[_studentId].approved, "Recommendation already approved");
        students[_studentId].approved = true;
    }

    // View student details
    function getStudent(uint256 _studentId) public view returns (
        string memory name,
        string memory email,
        string memory course,
        bool requested,
        bool approved
    ) {
        Student memory s = students[_studentId];
        return (s.name, s.email, s.course, s.requested, s.approved);
    }
}
