class Node {
	constructor(data, next = null) {
		this.data = data;
		this.next = next;
	}
}

class LinkList {
	constructor(head = null) {
		this.head = head;
	}

	prepend(value) {
		const newNode = new Node(value);
		newNode.next = this.head;
		this.head = newNode;
	}

	append(value) {
		// r1
		const newNode = new Node(value);
		if (this.head === null) {
			this.head = newNode;
			return;
		}
		let curr = this.head;
		while (curr.next) {
			curr = curr.next;
		}
		curr.next = newNode;
	}

	join(separator) {
		if (this.head === null) {
			// r2
			console.log('list is Empty');
			return;
		}
		let node = this.head;
		let linkStr = '';
		while (node) {
			linkStr = `${linkStr}${node.data}${node.next ? separator || ' =>' : ''} `;
			node = node.next;
		}
		return linkStr;
	}

	size() {
		let count = 0;
		let curr = this.head;
		while (curr) {
			curr = curr.next;
			count++;
		}
		return count;
	}

	at(n) {
		let curr = this.head;
		if (!curr) {
			console.log('list is Empty');
			return;
		}
		let count = 1;
		while (n > count) {
			count++;
			curr = curr.next;
		}
		return curr.data;
	}

	map(fn) {
		if (typeof fn !== 'function') return;
		let curr = this.head;
		let newList = new LinkList();
		while (curr) {
			newList.append(fn(curr.data));
			curr = curr.next;
		}
		return newList;
	}

	filter(fn) {
		if (typeof fn !== 'function') return;
		let curr = this.head;
		let newList = new LinkList();
		while (curr) {
			if (fn(curr.data)) {
				newList.append(fn(curr.data));
			}
			curr = curr.next;
		}
		return newList;
	}

	find(fn) {
		if (typeof fn !== 'function') return;
		let curr = this.head;
		let newList = new LinkList();
		while (curr) {
			if (fn(curr.data)) {
				newList.append(fn(curr.data));
				return;
			}
			curr = curr.next;
		}
		return newList;
	}
}

const upperCaseString = (str) => {
	if (typeof str == 'string') {
		return str.toUpperCase();
	}
	return new Error();
};

const filterStr = (str) => {
	if (str > 'c') {
		return str;
	}
};

const list = new LinkList();

list.append('b');
list.append('c');

list.prepend('a');

list.append('d');
list.append('e');

const size = list.size();
console.log('size list is ', size);

const node = list.at(3);
console.log('nth node is ', node);

const joinList = list.join();
console.log(`join list is ${joinList}`);

const mapList = list.map(upperCaseString);
console.log(`map list is  : ${mapList.join()}`);

const filterList = list.filter(filterStr);
console.log(`filter list is: ${filterList.join()}`);

const findList = list.find(filterStr);
console.log(`find list is ${findList.join()}`);
